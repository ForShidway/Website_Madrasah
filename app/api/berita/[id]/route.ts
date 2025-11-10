// // app/api/berita/[id]/route.ts
// import { NextRequest, NextResponse } from 'next/server';
// import prisma from '@/src/lib/prisma';
// import { adminAuth } from '@/src/lib/firebaseAdmin';

// // GET - Ambil berita berdasarkan ID
// export async function GET(
//   request: NextRequest,
//   { params }: { params: { id: string } }
// ) {
//   try {
//     const id = parseInt(params.id);

//     // Validasi ID
//     if (isNaN(id)) {
//       return NextResponse.json(
//         { 
//           success: false, 
//           message: 'ID berita tidak valid' 
//         },
//         { status: 400 }
//       );
//     }

//     const berita = await prisma.berita.findUnique({
//       where: { id },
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

//     if (!berita) {
//       return NextResponse.json(
//         { 
//           success: false, 
//           message: 'Berita tidak ditemukan' 
//         },
//         { status: 404 }
//       );
//     }

//     return NextResponse.json({
//       success: true,
//       data: berita
//     });
//   } catch (error) {
//     console.error('Error in GET /api/berita/[id]:', error);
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

// // PUT - Update berita
// export async function PUT(
//   request: NextRequest,
//   { params }: { params: { id: string } }
// ) {
//   console.log('===== PUT BERITA API CALLED =====');
  
//   try {
//     // Get token from Authorization header
//     const token = request.headers.get('Authorization')?.replace('Bearer ', '');
    
//     if (!token) {
//       return NextResponse.json({ 
//         success: false,
//         message: 'Anda harus login untuk mengupdate berita' 
//       }, { status: 401 });
//     }

//     // Verify Firebase token
//     const decoded = await adminAuth.verifyIdToken(token);
//     console.log('Token verified! User email:', decoded.email);

//     const id = parseInt(params.id);
//     const body = await request.json();

//     // Validasi ID
//     if (isNaN(id)) {
//       return NextResponse.json(
//         { 
//           success: false, 
//           message: 'ID berita tidak valid' 
//         },
//         { status: 400 }
//       );
//     }

//     // Validasi input
//     if (!body.judul || !body.isiBerita) {
//       return NextResponse.json(
//         { 
//           success: false, 
//           message: 'Judul dan isi berita harus diisi' 
//         },
//         { status: 400 }
//       );
//     }

//     // Check if berita exists
//     const beritaExists = await prisma.berita.findUnique({
//       where: { id }
//     });
    
//     if (!beritaExists) {
//       return NextResponse.json(
//         { 
//           success: false, 
//           message: 'Berita tidak ditemukan' 
//         },
//         { status: 404 }
//       );
//     }

//     // Update berita
//     const updatedBerita = await prisma.berita.update({
//       where: { id },
//       data: {
//         judul: body.judul,
//         isiBerita: body.isiBerita,
//         gambar: body.gambar || null,
//         dokumenPdf: body.dokumenPdf || null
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

//     console.log('Berita updated successfully:', id);

//     return NextResponse.json({
//       success: true,
//       message: 'Berita berhasil diupdate',
//       data: updatedBerita
//     });
//   } catch (error: any) {
//     console.error('Error in PUT /api/berita/[id]:', error);
//     return NextResponse.json(
//       { 
//         success: false, 
//         message: 'Gagal mengupdate berita',
//         error: error.message
//       },
//       { status: 500 }
//     );
//   }
// }

// app/api/berita/[id]/route.ts

import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/src/lib/prisma';
import { adminAuth } from '@/src/lib/firebaseAdmin'; // <-- DIUBAH: Menggunakan adminAuth

// =======================================================
// OTENTIKASI BARU: Verifikasi Token Firebase
// =======================================================
const verifyAdminAndGetPrismaUser = async (request: NextRequest) => {
  const authHeader = request.headers.get('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new Error('UNAUTHENTICATED');
  }

  const token = authHeader.split('Bearer ')[1];
  
  // DIUBAH: Menggunakan adminAuth secara langsung
  const decodedToken = await adminAuth.verifyIdToken(token);
  
  if (!decodedToken || !decodedToken.email) {
     throw new Error('UNAUTHENTICATED');
  }
  
  const prismaUser = await prisma.user.findUnique({
      where: { email: decodedToken.email },
  });

  if (!prismaUser) {
      throw new Error('USER_NOT_FOUND');
  }

  if (prismaUser.role !== 'ADMIN') {
      throw new Error('FORBIDDEN');
  }
  
  return prismaUser;
};


// GET - Ambil berita berdasarkan ID
export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        // Untuk GET detail, semua orang boleh lihat.
        // Jika hanya admin, tambahkan: await verifyAdminAndGetPrismaUser(request);
        
        const id = parseInt(params.id);
        if (isNaN(id)) {
            return NextResponse.json({ success: false, message: 'ID berita tidak valid' }, { status: 400 });
        }

        const berita = await prisma.berita.findUnique({
            where: { id: id },
            include: {
                author: { 
                    select: { name: true }
                }
            }
        });

        if (!berita) {
            return NextResponse.json({ success: false, message: 'Berita tidak ditemukan' }, { status: 404 });
        }

        return NextResponse.json({ success: true, data: berita });
    } catch (error) {
        console.error('Error in GET /api/berita/[id]:', error);
        return NextResponse.json(
            { success: false, message: 'Gagal mengambil data berita', error: (error as Error).message },
            { status: 500 }
        );
    }
}

// PUT - Update berita (Hanya Admin)
export async function PUT(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        // Verifikasi bahwa request datang dari Admin
        await verifyAdminAndGetPrismaUser(request); 

        const id = parseInt(params.id);
        const body = await request.json();

        if (isNaN(id)) {
            return NextResponse.json({ success: false, message: 'ID berita tidak valid' }, { status: 400 });
        }
        if (!body.judul || !body.isiBerita) {
            return NextResponse.json({ success: false, message: 'Judul dan isi berita harus diisi' }, { status: 400 });
        }

        const updatedBerita = await prisma.berita.update({
            where: { id: id },
            data: {
                judul: body.judul,
                isiBerita: body.isiBerita,
                gambar: body.gambar,
                dokumenPdf: body.dokumenPdf,
                // authorId tidak perlu diubah saat edit
            }
        });

        return NextResponse.json({
            success: true,
            message: 'Berita berhasil diupdate',
            data: updatedBerita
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
        console.error('Error in PUT /api/berita/[id]:', error);
        return NextResponse.json(
            { success: false, message: 'Gagal mengupdate berita', error: (error as Error).message },
            { status: 500 }
        );
    }
}