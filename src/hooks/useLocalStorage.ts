// src/hooks/useLocalStorage.ts

/**
 * Hook untuk mengelola state dengan localStorage dengan dukungan multi-pengguna.
 * Hook ini akan membuat kunci localStorage yang unik untuk setiap pengguna
 * berdasarkan userId dari NextAuth session, mencegah tumpang tindih data.
 */

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';

/**
 * Membuat kunci localStorage yang spesifik untuk pengguna.
 * Jika userId disediakan, kunci akan menjadi 'key_user_userId'.
 * Jika tidak, kunci akan tetap 'key'.
 *
 * @param {string} key - Kunci dasar.
 * @param {string | null} [userId] - ID pengguna (opsional).
 * @returns {string} Kunci localStorage yang unik.
 */
const getUserSpecificKey = (key: string, userId?: string | null): string => {
  // Jika userId ada, gunakan untuk membuat kunci unik
  return userId ? `${key}_user_${userId}` : key;
};

/**
 * Hook kustom untuk menyimpan dan mengambil data dari localStorage.
 * Auto-detect user ID dari NextAuth session.
 *
 * @template T - Tipe data yang akan disimpan.
 * @param {string} key - Kunci dasar untuk menyimpan data di localStorage.
 * @param {T} initialValue - Nilai awal jika tidak ada data di localStorage.
 * @returns {[T, (value: T | ((val: T) => T)) => void, boolean]} Tuple berisi [nilai, fungsi setter, status loaded].
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
) {
  // ✅ AUTO-DETECT USER ID dari NextAuth session
  const { data: session } = useSession();
  const userId = session?.user?.id || null;

  // Buat kunci yang spesifik untuk user berdasarkan userId
  const userKey = getUserSpecificKey(key, userId);

  /**
   * Fungsi untuk mendapatkan nilai dari localStorage.
   * @returns {T} Nilai dari localStorage atau initialValue jika tidak ada.
   */
  const getStoredValue = (): T => {
    // Pastikan kode hanya berjalan di lingkungan browser
    if (typeof window === 'undefined') {
      return initialValue;
    }

    // Jika belum login (userId null), return initialValue
    if (!userId) {
      return initialValue;
    }

    try {
      const item = window.localStorage.getItem(userKey);
      // Jika item ada, parse JSON-nya. Jika tidak, kembalikan nilai awal.
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${userKey}":`, error);
      return initialValue;
    }
  };

  // Inisialisasi state dengan nilai dari localStorage (jika ada)
  const [storedValue, setStoredValue] = useState<T>(initialValue);
  const [isLoaded, setIsLoaded] = useState(false);

  /**
   * useEffect untuk menangani perubahan userId.
   * Efek ini akan berjalan saat komponen pertama kali dibuat
   * dan setiap kali `userKey` berubah (misalnya saat login/logout).
   */
  useEffect(() => {
    // Tunggu sampai session ready
    if (!session) {
      setIsLoaded(false);
      return;
    }

    // Set isLoaded ke false sementara untuk mencegah flicker data lama
    setIsLoaded(false);
    
    // Baca ulang data dari localStorage dengan kunci yang baru (atau lama)
    const newValue = getStoredValue();
    setStoredValue(newValue);
    
    // Tandai bahwa data telah selesai dimuat
    setIsLoaded(true);
  }, [userKey, session?.user?.id]); // Dependency array memastikan efek ini berjalan saat userKey atau userId berubah

  /**
   * Fungsi untuk menetapkan nilai baru ke state dan localStorage.
   * @param {T | ((val: T) => T)} value - Nilai baru atau fungsi updater.
   */
  const setValue = (value: T | ((val: T) => T)) => {
    // Cegah save jika belum login
    if (!userId) {
      console.warn('Cannot save to localStorage: User not logged in');
      return;
    }

    try {
      // Tentukan nilai yang akan disimpan (mendukung fungsi updater seperti useState)
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      
      // Perbarui state React
      setStoredValue(valueToStore);
      
      // Simpan ke localStorage dengan kunci yang spesifik untuk user
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(userKey, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.error(`Error setting localStorage key "${userKey}":`, error);
    }
  };

  // Kembalikan state, fungsi setter, dan status loaded
  return [storedValue, setValue, isLoaded] as const;
}