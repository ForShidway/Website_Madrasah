// // app/api/berita/route.ts
// import { NextRequest, NextResponse } from 'next/server';
// import prisma from '@/src/lib/prisma';
// import { adminAuth } from '@/src/lib/firebaseAdmin';

// // POST - Tambah berita baru
// export async function POST(request: NextRequest) {
//   console.log('===== POST BERITA API CALLED =====');
  
//   try {
//     // Get token from Authorization header
//     const authHeader = request.headers.get('Authorization');
//     console.log('Authorization header:', authHeader ? 'Present' : 'Missing');
    
//     const token = authHeader?.replace('Bearer ', '');
//     console.log('Token received:', token ? 'Yes (length: ' + token.length + ')' : 'No');
    
//     if (!token) {
//       console.error('No token provided');
//       return NextResponse.json({ 
//         success: false,
//         message: 'Anda harus login untuk menambah berita',
//         error: 'Token tidak ditemukan'
//       }, { status: 401 });
//     }

//     // Verify Firebase token
//     console.log('Verifying Firebase token...');
//     let decoded;
//     try {
//       decoded = await adminAuth.verifyIdToken(token);
//       console.log('Token verified! User email:', decoded.email);
//     } catch (firebaseError: any) {
//       console.error('Firebase token verification failed:', firebaseError.message);
//       return NextResponse.json({
//         success: false,
//         message: 'Token tidak valid',
//         error: 'Silakan login ulang'
//       }, { status: 401 });
//     }

//     // Get user from database by email
//     console.log('Finding user in database...');
//     const user = await prisma.user.findUnique({
//       where: { email: decoded.email! }
//     });

//     if (!user) {
//       console.error('User not found in database for email:', decoded.email);
//       return NextResponse.json({
//         success: false,
//         message: 'User tidak ditemukan di database',
//         error: 'Akun belum terdaftar di sistem. Silakan hubungi administrator.'
//       }, { status: 404 });
//     }

//     console.log('User found:', user.name, 'with ID:', user.id);

//     // Parse request body
//     const body = await request.json();
//     console.log('Request body received:', { 
//       judul: body.judul?.substring(0, 50) + '...',
//       isiBerita: body.isiBerita ? 'Present' : 'Missing',
//       gambar: body.gambar ? 'Present' : 'Missing'
//     });
    
//     // Validasi input
//     if (!body.judul || !body.isiBerita) {
//       return NextResponse.json(
//         { 
//           success: false, 
//           message: 'Judul dan isi berita harus diisi',
//           error: 'Data tidak lengkap'
//         },
//         { status: 400 }
//       );
//     }

//     // Create berita dengan authorId dari user yang login
//     console.log('Creating berita in database...');
//     const newBerita = await prisma.berita.create({
//       data: {
//         judul: body.judul,
//         isiBerita: body.isiBerita,
//         gambar: body.gambar || null,
//         dokumenPdf: body.dokumenPdf || null,
//         authorId: user.id, // ✅ AUTHOR OTOMATIS DARI USER LOGIN
//         tanggal: new Date()
//       },
//       include: {
//         author: {
//           select: {
//             id: true,
//             name: true,
//             email: true
//           }
//         }
//       }
//     });

//     console.log('✅ Berita created successfully! ID:', newBerita.id);

//     return NextResponse.json({
//       success: true,
//       message: 'Berita berhasil ditambahkan',
//       data: newBerita
//     }, { status: 201 });
    
//   } catch (error: any) {
//     console.error('===== POST BERITA ERROR =====');
//     console.error('Error name:', error.name);
//     console.error('Error message:', error.message);
//     console.error('Error code:', error.code);
//     console.error('Full error:', error);
    
//     // Prisma-specific errors
//     if (error.code === 'P2002') {
//       return NextResponse.json({
//         success: false,
//         message: 'Data duplikat',
//         error: 'Berita dengan data yang sama sudah ada'
//       }, { status: 400 });
//     }
    
//     if (error.code === 'P2003') {
//       return NextResponse.json({
//         success: false,
//         message: 'Foreign key constraint failed',
//         error: 'User tidak valid'
//       }, { status: 400 });
//     }

//     return NextResponse.json(
//       { 
//         success: false, 
//         message: 'Gagal menambahkan berita',
//         error: error.message || 'Unknown error'
//       },
//       { status: 500 }
//     );
//   }
// }

// // GET - Ambil semua berita
// export async function GET(request: NextRequest) {
//   try {
//     const beritas = await prisma.berita.findMany({
//       include: {
//         author: {
//           select: {
//             id: true,
//             name: true,
//             email: true
//           }
//         }
//       },
//       orderBy: {
//         tanggal: 'desc'
//       }
//     });

//     return NextResponse.json({
//       success: true,
//       data: beritas,
//       total: beritas.length
//     });
//   } catch (error) {
//     console.error('Error in GET /api/berita:', error);
//     return NextResponse.json(
//       { 
//         success: false, 
//         message: 'Gagal mengambil data berita',
//         error: error instanceof Error ? error.message : 'Unknown error'
//       },
//       { status: 500 }
//     );
//   }
// }

// // DELETE - Hapus berita
// export async function DELETE(request: NextRequest) {
//   console.log('===== DELETE BERITA API CALLED =====');
  
//   try {
//     const { searchParams } = new URL(request.url);
//     const id = parseInt(searchParams.get('id') || '0');

//     if (!id || isNaN(id)) {
//       return NextResponse.json(
//         { success: false, message: 'ID berita tidak valid' },
//         { status: 400 }
//       );
//     }

//     // Check if berita exists
//     const beritaExists = await prisma.berita.findUnique({
//       where: { id }
//     });
    
//     if (!beritaExists) {
//       return NextResponse.json(
//         { success: false, message: 'Berita tidak ditemukan' },
//         { status: 404 }
//       );
//     }

//     // Delete berita
//     await prisma.berita.delete({
//       where: { id }
//     });

//     console.log('Berita deleted successfully:', id);

//     return NextResponse.json({
//       success: true,
//       message: 'Berita berhasil dihapus'
//     });
//   } catch (error: any) {
//     console.error('Error in DELETE /api/berita:', error);
//     return NextResponse.json(
//       { 
//         success: false, 
//         message: 'Gagal menghapus berita',
//         error: error.message
//       },
//       { status: 500 }
//     );
//   }
// }


// app/api/berita/route.ts

import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/src/lib/prisma';
import { adminAuth } from '@/src/lib/firebaseAdmin'; // <-- DIUBAH: Menggunakan adminAuth

// =======================================================
// OTENTIKASI BARU: Verifikasi Token Firebase
// =======================================================
const verifyAdminAndGetPrismaUser = async (request: NextRequest) => {
  const authHeader = request.headers.get('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new Error('UNAUTHENTICATED'); // Tidak ada token
  }

  const token = authHeader.split('Bearer ')[1];
  
  // Verifikasi token menggunakan Firebase Admin SDK
  // DIUBAH: Menggunakan adminAuth secara langsung
  const decodedToken = await adminAuth.verifyIdToken(token);
  if (!decodedToken || !decodedToken.email) {
     throw new Error('UNAUTHENTICATED'); // Token tidak valid
  }
  
  // Cari user di database Prisma menggunakan email dari token
  const prismaUser = await prisma.user.findUnique({
      where: { email: decodedToken.email },
  });

  if (!prismaUser) {
      throw new Error('USER_NOT_FOUND'); // User ada di Firebase, tapi tidak di Prisma
  }

  // Cek role user
  if (prismaUser.role !== 'ADMIN') {
      throw new Error('FORBIDDEN'); // User bukan Admin
  }
  
  // Kembalikan data user Prisma (termasuk ID: 13, dll)
  return prismaUser;
};


// GET - Ambil semua berita
export async function GET(request: NextRequest) {
    try {
        const beritas = await prisma.berita.findMany({
            orderBy: {
                tanggal: 'desc',
            },
            include: {
                author: { 
                    select: { name: true }
                }
            }
        });

        return NextResponse.json({
            success: true,
            data: beritas,
            total: beritas.length
        });
    } catch (error) {
        console.error('Error in GET /api/berita:', error);
        return NextResponse.json(
            { success: false, message: 'Gagal mengambil data berita', error: (error as Error).message },
            { status: 500 }
        );
    }
}

// POST - Tambah berita baru (Hanya Admin)
export async function POST(request: NextRequest) {
    try {
        // Verifikasi bahwa request datang dari Admin
        const adminUser = await verifyAdminAndGetPrismaUser(request); 

        const body = await request.json();

        // Validasi input
        if (!body.judul || !body.isiBerita) {
            return NextResponse.json(
                { success: false, message: 'Data input tidak lengkap.' },
                { status: 400 }
            );
        }

        // Simpan ke database menggunakan Prisma
        const newBerita = await prisma.berita.create({
            data: {
                judul: body.judul,
                isiBerita: body.isiBerita,
                gambar: body.gambar || null,
                dokumenPdf: body.dokumenPdf || null,
                tanggal: new Date(),
                // Gunakan ID Admin yang sudah diverifikasi dari token
                authorId: adminUser.id, 
            },
        });

        return NextResponse.json({
            success: true,
            message: 'Berita berhasil ditambahkan',
            data: newBerita
        }, { status: 201 });
    } catch (error) {
        if (error instanceof Error) {
            if (error.message === 'FORBIDDEN') {
                return NextResponse.json({ success: false, message: 'Akses Ditolak: Hanya Admin.' }, { status: 403 });
            }
            if (error.message === 'UNAUTHENTICATED' || error.message === 'USER_NOT_FOUND') {
                 return NextResponse.json({ success: false, message: 'Otentikasi Gagal.' }, { status: 401 });
            }
        }
        console.error('Error in POST /api/berita:', error);
        return NextResponse.json(
            { success: false, message: 'Gagal menambahkan berita', error: (error as Error).message },
            { status: 500 }
        );
    }
}

// DELETE - Hapus berita (Hanya Admin)
export async function DELETE(request: NextRequest) {
    try {
        // Verifikasi bahwa request datang dari Admin
        await verifyAdminAndGetPrismaUser(request); 

        const { searchParams } = new URL(request.url);
        const id = parseInt(searchParams.get('id') || '0');

        if (!id || isNaN(id)) {
            return NextResponse.json(
                { success: false, message: 'ID berita tidak valid' },
                { status: 400 }
            );
        }

        await prisma.berita.delete({
            where: { id: id },
        });

        return NextResponse.json({
            success: true,
            message: 'Berita berhasil dihapus'
        });
    } catch (error: any) {
        if (error instanceof Error) {
            if (error.message === 'FORBIDDEN') {
                return NextResponse.json({ success: false, message: 'Akses Ditolak: Hanya Admin.' }, { status: 403 });
            }
            if (error.message === 'UNAUTHENTICATED' || error.message === 'USER_NOT_FOUND') {
                 return NextResponse.json({ success: false, message: 'Otentikasi Gagal.' }, { status: 401 });
            }
        }
        if (error.code === 'P2025') { 
             return NextResponse.json({ success: false, message: 'Berita tidak ditemukan' }, { status: 404 });
        }
        console.error('Error in DELETE /api/berita:', error);
        return NextResponse.json(
            { success: false, message: 'Gagal menghapus berita', error: (error as Error).message },
            { status: 500 }
        );
    }
}