
'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { auth } from '@/src/lib/firebase';
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  GoogleAuthProvider, 
  signInWithPopup,
  User
} from 'firebase/auth';
import { useRouter } from 'next/navigation';

// ===== TIPE DATA UNTUK CONTEXT =====
interface AuthContextType {
  user: User | null;           // User Firebase (info email, uid, dll)
  loading: boolean;            // Status loading saat cek auth
  userRole: string | null;     // Role user dari database (ADMIN, CALONSISWA, dll)
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  loginGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

// ===== BUAT CONTEXT =====
const AuthContext = createContext<AuthContextType>(null!);

// ===== PROVIDER COMPONENT (Wrapper untuk App) =====
export function AuthProvider({ children }: { children: React.ReactNode }) {
  // STATE: Menyimpan data user dari Firebase
  const [user, setUser] = useState<User | null>(null);
  
  // STATE: Menyimpan role user dari database (ADMIN, CALONSISWA, dll)
  const [userRole, setUserRole] = useState<string | null>(null);
  
  // STATE: Status loading saat fetch data user
  const [loading, setLoading] = useState(true);
  
  // ROUTER: Untuk redirect ke halaman lain
  const router = useRouter();

  // ===== EFFECT: MONITOR AUTH STATE CHANGES =====
  // Jalan otomatis saat user login/logout atau saat pertama kali load page
  useEffect(() => {
    // onAuthStateChanged: Firebase listener untuk deteksi perubahan auth
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      console.log('Auth state changed:', user ? user.email : 'No user');
      setUser(user);
      
      // Jika user login, fetch role dari database
      // if (user) {
      //   try {
      //     const token = await user.getIdToken();
          
      //     // Panggil API untuk get user role dari database
      //     const response = await fetch('/api/users/me', {
      //       headers: {
      //         'Authorization': `Bearer ${token}`
      //       }
      //     });
          
      //     const data = await response.json();
      //     console.log('User role from database:', data.role);
      //     setUserRole(data.role); // Simpan role ke state
      //   } catch (error) {
      //     console.error('Failed to fetch user role:', error);
      //     setUserRole(null);
      //   }
      // } else {
      //   setUserRole(null); // User logout, clear role
      // }
      
      setLoading(false); // Loading selesai
    });
    
    return unsubscribe; // Cleanup listener saat component unmount
  }, []);

  // ===== HELPER FUNCTION: REDIRECT BERDASARKAN ROLE =====
  // Fungsi ini yang menentukan ke mana user akan diarahkan setelah login
  const redirectBasedOnRole = (role: string) => {
    console.log('🚀 Redirecting based on role:', role);
    
    if (role === 'CALONSISWA') {
      // Jika role CALONSISWA → redirect ke halaman data siswa
      console.log('➡️ Redirecting to: /calonsiswa/data-siswa');
      router.push('/calonsiswa/data-siswa');
      
    } else if (role === 'ADMIN') {
      // Jika role ADMIN → redirect ke dashboard admin
      console.log('➡️ Redirecting to: /admin/dashboard');
      router.push('/admin/dashboard');
      
    } else if (role === 'PANITIAPPDB') {
      // Jika role PANITIA PPDB → redirect ke dashboard admin (atau buat halaman khusus)
      console.log('➡️ Redirecting to: /admin/dashboard');
      router.push('/admin/dashboard');
      
    } else {
      // Role lain atau tidak dikenali → redirect ke home
      console.log('➡️ Redirecting to: / (home)');
      router.push('/');
    }
  };

  // ===== FUNCTION: LOGIN EMAIL/PASSWORD =====
  const login = async (email: string, password: string) => {
    try {
      console.log('🔐 Login starting...');
      
      // 1. Login ke Firebase Authentication
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const token = await userCredential.user.getIdToken();
      
      console.log('✅ Firebase login success, token received');
      
      // 2. Simpan token ke cookie (untuk authentication di server-side)
      document.cookie = `token=${token}; path=/; max-age=3600`;
      console.log('🍪 Token saved to cookie');
      
      // 3. Fetch user role dari database
      const response = await fetch('/api/users/me', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      const data = await response.json();
      console.log('📋 User data from database:', data);
      
      // 4. Redirect berdasarkan role
      redirectBasedOnRole(data.role);
      
    } catch (error) {
      console.error('❌ Login error:', error);
      throw error; // Lempar error ke component yang memanggil
    }
  };

  // ===== FUNCTION: REGISTER (Buat akun baru) =====
  const register = async (email: string, password: string, name: string) => {
    try {
      console.log('📝 Register starting...');
      
      // 1. Buat user baru di Firebase Authentication
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const token = await userCredential.user.getIdToken();
      
      console.log('✅ User created in Firebase');
      
      // 2. Simpan token ke cookie
      document.cookie = `token=${token}; path=/; max-age=3600`;
      console.log('🍪 Token saved to cookie');
      
      // 3. Sync user ke database (Prisma) dengan nama
      console.log('💾 Syncing user to database...');
      try {
        const response = await fetch('/api/auth/sync', {
          method: 'POST',
          headers: { 
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ name }), // Kirim nama user
        });
        
        const data = await response.json();
        console.log('✅ Sync response:', data);
        
        if (!response.ok) {
          console.error('⚠️ Sync failed:', data);
        }
        
        // 4. Redirect berdasarkan role (default: CALONSISWA)
        redirectBasedOnRole(data.user?.role || 'CALONSISWA');
        
      } catch (syncError) {
        console.error('❌ Sync error:', syncError);
        // Tetap redirect meski sync gagal (user sudah dibuat di Firebase)
        redirectBasedOnRole('CALONSISWA'); // Fallback ke role default
      }
      
    } catch (error) {
      console.error('❌ Register error:', error);
      throw error;
    }
  };

  // ===== FUNCTION: LOGIN WITH GOOGLE =====
  const loginGoogle = async () => {
    try {
      console.log('🔐 Starting Google login...');
      
      // 1. Setup Google provider
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({
        prompt: 'select_account' // Force Google untuk tampilkan pilihan akun
      });
      
      console.log('🪟 Opening Google popup...');
      
      // 2. Buka popup Google untuk login
      const userCredential = await signInWithPopup(auth, provider);
      console.log('✅ Google login success! User:', userCredential.user.email);
      
      // 3. Dapatkan token dari Firebase
      const token = await userCredential.user.getIdToken();
      
      // 4. Simpan token ke cookie
      document.cookie = `token=${token}; path=/; max-age=3600`;
      console.log('🍪 Token saved to cookie');
      
      // 5. Sync user ke database (Prisma)
      console.log('💾 Syncing to database...');
      try {
        const response = await fetch('/api/auth/sync', {
          method: 'POST',
          headers: { 
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ 
            // Gunakan displayName dari Google, atau ambil dari email jika tidak ada
            name: userCredential.user.displayName || 
                  userCredential.user.email?.split('@')[0] || 
                  'User'
          }),
        });
        
        const data = await response.json();
        console.log('✅ Sync response:', data);
        
        if (!response.ok) {
          console.error('⚠️ Sync failed but continuing...', data);
        }
        
        // 6. Redirect berdasarkan role
        redirectBasedOnRole(data.user?.role || 'CALONSISWA');
        
      } catch (syncError) {
        console.error('❌ Sync error but continuing:', syncError);
        // Tetap redirect meski sync gagal
        redirectBasedOnRole('CALONSISWA');
      }
      
    } catch (error: any) {
      console.error('❌ Google login error:', error);
      console.error('Error code:', error.code);
      console.error('Error message:', error.message);
      throw error;
    }
  };

  // ===== FUNCTION: LOGOUT =====
  const logout = async () => {
    try {
      console.log('👋 Logging out...');
      
      // 1. Logout dari Firebase
      await signOut(auth);
      
      // 2. Hapus cookie token
      document.cookie = 'token=; path=/; max-age=0';
      
      // 3. Clear role dari state
      setUserRole(null);
      
      // 4. Redirect ke halaman login
      console.log('➡️ Redirecting to login page');
      router.push('/login');
      
    } catch (error) {
      console.error('❌ Logout error:', error);
      throw error;
    }
  };

  // ===== RETURN PROVIDER =====
  // Semua children component bisa akses value ini lewat useAuth()
  return (
    <AuthContext.Provider value={{ 
      user,        // User Firebase
      loading,     // Status loading
      userRole,    // Role dari database
      login,       // Function login
      register,    // Function register
      loginGoogle, // Function login Google
      logout       // Function logout
    }}>
      {children}
    </AuthContext.Provider>
  );
}

// ===== CUSTOM HOOK: useAuth =====
// Hook ini untuk akses AuthContext dari component lain
// Contoh pakai: const { user, login, logout } = useAuth();
export const useAuth = () => useContext(AuthContext);