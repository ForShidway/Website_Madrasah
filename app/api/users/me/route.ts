// app/api/users/me/route.ts

import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/src/lib/prisma';
// import { adminAuth } from '@/src/lib/firebaseAdmin'; // Import firebaseAdmin Anda

/**
 * API Endpoint ini bertujuan untuk mengambil data user (dari database Prisma)
 * berdasarkan token otentikasi Firebase yang dikirim dari frontend.
 */
export async function GET(request: NextRequest) {
  return NextResponse.json(
    { success: false, message: 'Endpoint nonaktif sementara' },
    { status: 503 }
  );
/*
  try {
    // 1. Ambil Bearer Token dari header Authorization
    const authHeader = request.headers.get('Authorization');
    if (authHeader === null) {
      return NextResponse.json(
        { success: false, message: 'Otentikasi Gagal: Token tidak ditemukan' },
        { status: 401 }
      );
    }
    if (!authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { success: false, message: 'Otentikasi Gagal: Format token salah' },
        { status: 401 }
      );
    }
    const token = authHeader.substring(7);

    // // 2. Verifikasi token tersebut menggunakan Firebase Admin
    // const decodedToken = await adminAuth.verifyIdToken(token);
    // if (!decodedToken || !decodedToken.email) {
    //   return NextResponse.json(
    //     { success: false, message: 'Otentikasi Gagal: Token tidak valid' }, 
    //     { status: 401 }
    //   );
    // }

    // // 3. Cari user di database Prisma menggunakan email dari token
    // const prismaUser = await prisma.user.findUnique({
    //   where: { email: decodedToken.email },
    //   // Pilih data yang ingin Anda kirim kembali ke frontend
    //   select: {
    //     id: true,
    //     name: true,
    //     email: true,
    //     role: true,
    //   }
    // });

    // // 4. Jika user tidak ditemukan di database Prisma
    // if (!prismaUser) {
    //   return NextResponse.json(
    //     { success: false, message: 'User tidak ditemukan di database kami' }, 
    //     { status: 404 }
    //   );
    // }

    // // 5. Kirim data user (termasuk ID Prisma dan Role) kembali ke frontend
    // return NextResponse.json({
    //   success: true,
    //   user: prismaUser 
    // });

  } catch (error: any) {
    console.error('Error in /api/users/me:', error);
    
    // Tangani error jika token expired
    if (error.code === 'auth/id-token-expired') {
        return NextResponse.json(
            { success: false, message: 'Otentikasi Gagal: Token Anda sudah expired. Silakan login kembali.' }, 
            { status: 401 }
        );
    }
    
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server internal', error: error.message }, 
      { status: 500 }
    );
  }
  */
}