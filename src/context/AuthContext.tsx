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

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  loginGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>(null!);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      console.log('Auth state changed:', user ? user.email : 'No user');
      setUser(user);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const login = async (email: string, password: string) => {
    try {
      console.log('Login starting...');
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const token = await userCredential.user.getIdToken();
      
      console.log('Token received:', token.substring(0, 20) + '...');
      document.cookie = `token=${token}; path=/; max-age=3600`;
      console.log('Cookie set, redirecting to /admin');
      
      router.push('/admin');
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  };

  const register = async (email: string, password: string, name: string) => {
    try {
      console.log('Register starting...');
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const token = await userCredential.user.getIdToken();
      
      console.log('User created in Firebase, syncing to Prisma...');
      document.cookie = `token=${token}; path=/; max-age=3600`;
      
      try {
        const response = await fetch('/api/auth/sync', {
          method: 'POST',
          headers: { 
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ name }),
        });
        
        const data = await response.json();
        console.log('Sync response:', data);
        
        if (!response.ok) {
          console.error('Sync failed:', data);
        } else {
          console.log('Sync success!');
        }
      } catch (syncError) {
        console.error('Sync error:', syncError);
      }
      
      console.log('Redirecting to /admin');
      router.push('/admin');
    } catch (error) {
      console.error('Register error:', error);
      throw error;
    }
  };

  const loginGoogle = async () => {
    try {
      console.log('Starting Google login...');
      
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({
        prompt: 'select_account'
      });
      
      console.log('Opening Google popup...');
      const userCredential = await signInWithPopup(auth, provider);
      console.log('Google login success! User:', userCredential.user.email);
      
      const token = await userCredential.user.getIdToken();
      console.log('Token received:', token.substring(0, 20) + '...');
      
      document.cookie = `token=${token}; path=/; max-age=3600`;
      console.log('Cookie set');
      
      // Sync ke Prisma
      console.log('Syncing to Prisma...');
      try {
        const response = await fetch('/api/auth/sync', {
          method: 'POST',
          headers: { 
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ 
            name: userCredential.user.displayName || userCredential.user.email?.split('@')[0] || 'User'
          }),
        });
        
        const data = await response.json();
        console.log('Sync response:', data);
        
        if (!response.ok) {
          console.error('Sync failed but continuing...', data);
        } else {
          console.log('Sync success!');
        }
      } catch (syncError) {
        console.error('Sync error but continuing:', syncError);
      }
      
      console.log('Redirecting to /admin...');
      
      // GUNAKAN window.location untuk force redirect (bukan router.push)
      window.location.href = '/admin';
      
    } catch (error: any) {
      console.error('Google login error:', error);
      console.error('Error code:', error.code);
      console.error('Error message:', error.message);
      throw error;
    }
  };

  const logout = async () => {
    try {
      console.log('Logging out...');
      await signOut(auth);
      document.cookie = 'token=; path=/; max-age=0';
      router.push('/login');
    } catch (error) {
      console.error('Logout error:', error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, loginGoogle, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);