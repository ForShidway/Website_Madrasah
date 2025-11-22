// //app/api/panitiappdb/pendaftar/[id]/route.ts

// import { NextRequest, NextResponse } from 'next/server';
// import { getServerSession } from 'next-auth';
// import { authOptions } from '@/app/api/auth/[...nextauth]/route';
// import { PrismaClient } from '@prisma/client';

// const prisma = new PrismaClient();

// export async function GET(
//   request: NextRequest,
//   { params }: { params: { id: string } }
// ) {
//   try {
//     const session = await getServerSession(authOptions);
    
//     // Check authentication
//     if (!session?.user) {
//       return NextResponse.json(
//         { success: false, message: 'Unauthorized - Please login' },
//         { status: 401 }
//       );
//     }

//     // Check role - only PANITIAPPDB and ADMIN can access
//     if (session.user.role !== 'PANITIAPPDB' && session.user.role !== 'ADMIN') {
//       return NextResponse.json(
//         { success: false, message: 'Forbidden - Only Panitia PPDB can view this data' },
//         { status: 403 }
//       );
//     }

//     // Parse ID
//     const pendaftarId = parseInt(params.id);
    
//     if (isNaN(pendaftarId)) {
//       return NextResponse.json(
//         { success: false, message: 'Invalid ID format' },
//         { status: 400 }
//       );
//     }

//     // Get complete data from DataSiswa with all relations
//     const dataSiswa = await prisma.dataSiswa.findUnique({
//       where: { id: pendaftarId },
//       include: {
//         user: {
//           select: {
//             name: true,
//             email: true,
//             createdAt: true
//           }
//         },
//         dataOrangTua: true,
//         dataTambahan: true,
//         dokumen: true
//       }
//     });

//     if (!dataSiswa) {
//       return NextResponse.json(
//         { success: false, message: 'Data pendaftar tidak ditemukan' },
//         { status: 404 }
//       );
//     }

//     // Flatten the data structure for easier frontend consumption
//     const flattenedData = {
//       id: dataSiswa.id,
//       noPendaftaran: dataSiswa.noPendaftaran,
//       status: dataSiswa.status,
//       // Data Siswa
//       namaLengkap: dataSiswa.namaLengkap,
//       jenisKelamin: dataSiswa.jenisKelamin,
//       tempatLahir: dataSiswa.tempatLahir,
//       tanggalLahir: dataSiswa.tanggalLahir,
//       nisn: dataSiswa.nisn,
//       agama: dataSiswa.agama,
//       alamatLengkap: dataSiswa.alamatLengkap,
//       desaNagari: dataSiswa.desaNagari,
//       kecamatan: dataSiswa.kecamatan,
//       kabupatenKota: dataSiswa.kabupatenKota,
//       nomorHpAktif: dataSiswa.nomorHpAktif,
//       asalSekolah: dataSiswa.asalSekolah,
//       nomorIjazah: dataSiswa.nomorIjazah,
//       tahunLulus: dataSiswa.tahunLulus,
//       jumlahSaudaraKandung: dataSiswa.jumlahSaudaraKandung,
//       createdAt: dataSiswa.createdAt,
//       updatedAt: dataSiswa.updatedAt,
//       user: dataSiswa.user,
//       // Data Orang Tua
//       namaAyah: dataSiswa.dataOrangTua?.namaAyah || null,
//       pekerjaanAyah: dataSiswa.dataOrangTua?.pekerjaanAyah || null,
//       pendidikanAyah: dataSiswa.dataOrangTua?.pendidikanAyah || null,
//       noHpAyah: dataSiswa.dataOrangTua?.noHpAyah || null,
//       alamatAyah: dataSiswa.dataOrangTua?.alamatAyah || null,
//       namaIbu: dataSiswa.dataOrangTua?.namaIbu || null,
//       pekerjaanIbu: dataSiswa.dataOrangTua?.pekerjaanIbu || null,
//       pendidikanIbu: dataSiswa.dataOrangTua?.pendidikanIbu || null,
//       noHpIbu: dataSiswa.dataOrangTua?.noHpIbu || null,
//       alamatIbu: dataSiswa.dataOrangTua?.alamatIbu || null,
//       namaWali: dataSiswa.dataOrangTua?.namaWali || null,
//       pekerjaanWali: dataSiswa.dataOrangTua?.pekerjaanWali || null,
//       pendidikanWali: dataSiswa.dataOrangTua?.pendidikanWali || null,
//       noHpWali: dataSiswa.dataOrangTua?.noHpWali || null,
//       alamatWali: dataSiswa.dataOrangTua?.alamatWali || null,
//       // Data Tambahan
//       tinggalBersama: dataSiswa.dataTambahan?.tinggalBersama || null,
//       jarakRumahKeMadrasah: dataSiswa.dataTambahan?.jarakRumahKeMadrasah || null,
//       transportasiKeMadrasah: dataSiswa.dataTambahan?.transportasiKeMadrasah || null,
//       hafalanAlQuran: dataSiswa.dataTambahan?.hafalanAlQuran || null,
//       prestasiYangPernahDiraih: dataSiswa.dataTambahan?.prestasiYangPernahDiraih || null,
//       // Dokumen
//       fotoIjazah: dataSiswa.dokumen?.fotoIjazah || null,
//       fotoSKHU: dataSiswa.dokumen?.fotoSKHU || null,
//       fotoAktaKelahiran: dataSiswa.dokumen?.fotoAktaKelahiran || null,
//       fotoKartuKeluarga: dataSiswa.dokumen?.fotoKartuKeluarga || null,
//       pasFoto: dataSiswa.dokumen?.pasFoto || null,
//       fotoKTPOrangTua: dataSiswa.dokumen?.fotoKTPOrangTua || null,
//       pernyataanSetuju: dataSiswa.dokumen?.pernyataanSetuju || false
//     };

//     console.log(`👁️ Detail viewed by ${session.user.email}: Pendaftar #${pendaftarId} - ${dataSiswa.namaLengkap}`);

//     return NextResponse.json({
//       success: true,
//       data: flattenedData
//     });

//   } catch (error: any) {
//     console.error('Error fetching pendaftar detail:', error);
//     return NextResponse.json(
//       { 
//         success: false, 
//         message: 'Internal server error',
//         error: error.message 
//       },
//       { status: 500 }
//     );
//   }
// }

// // DELETE pendaftar (optional - untuk hapus data)
// export async function DELETE(
//   request: NextRequest,
//   { params }: { params: { id: string } }
// ) {
//   try {
//     const session = await getServerSession(authOptions);
    
//     if (!session?.user) {
//       return NextResponse.json(
//         { success: false, message: 'Unauthorized' },
//         { status: 401 }
//       );
//     }

//     // Only ADMIN can delete
//     if (session.user.role !== 'ADMIN') {
//       return NextResponse.json(
//         { success: false, message: 'Forbidden - Only Admin can delete data' },
//         { status: 403 }
//       );
//     }

//     const pendaftarId = parseInt(params.id);
    
//     if (isNaN(pendaftarId)) {
//       return NextResponse.json(
//         { success: false, message: 'Invalid ID format' },
//         { status: 400 }
//       );
//     }

//     // Check if exists
//     const existingDataSiswa = await prisma.dataSiswa.findUnique({
//       where: { id: pendaftarId },
//       select: {
//         id: true,
//         namaLengkap: true,
//         noPendaftaran: true
//       }
//     });

//     if (!existingDataSiswa) {
//       return NextResponse.json(
//         { success: false, message: 'Data tidak ditemukan' },
//         { status: 404 }
//       );
//     }

//     // Delete DataSiswa - cascade will delete related data (DataOrangTua, DataTambahan, Dokumen)
//     await prisma.dataSiswa.delete({
//       where: { id: pendaftarId }
//     });

//     console.log(`🗑️ Pendaftar deleted by ${session.user.email}: ${existingDataSiswa.namaLengkap} (#${existingDataSiswa.noPendaftaran})`);

//     return NextResponse.json({
//       success: true,
//       message: 'Data pendaftar berhasil dihapus'
//     });

//   } catch (error: any) {
//     console.error('Error deleting pendaftar:', error);
//     return NextResponse.json(
//       { 
//         success: false, 
//         message: 'Internal server error',
//         error: error.message 
//       },
//       { status: 500 }
//     );
//   }
// }

// // PATCH pendaftar (optional - untuk edit data)
// export async function PATCH(
//   request: NextRequest,
//   { params }: { params: { id: string } }
// ) {
//   try {
//     const session = await getServerSession(authOptions);
    
//     if (!session?.user) {
//       return NextResponse.json(
//         { success: false, message: 'Unauthorized' },
//         { status: 401 }
//       );
//     }

//     if (session.user.role !== 'PANITIAPPDB' && session.user.role !== 'ADMIN') {
//       return NextResponse.json(
//         { success: false, message: 'Forbidden' },
//         { status: 403 }
//       );
//     }

//     const pendaftarId = parseInt(params.id);
    
//     if (isNaN(pendaftarId)) {
//       return NextResponse.json(
//         { success: false, message: 'Invalid ID format' },
//         { status: 400 }
//       );
//     }

//     const body = await request.json();

//     // Check if exists
//     const existingDataSiswa = await prisma.dataSiswa.findUnique({
//       where: { id: pendaftarId }
//     });

//     if (!existingDataSiswa) {
//       return NextResponse.json(
//         { success: false, message: 'Data tidak ditemukan' },
//         { status: 404 }
//       );
//     }

//     // Prepare update data - remove fields that shouldn't be updated directly
//     const { dataOrangTua, dataTambahan, dokumen, ...dataSiswaUpdate } = body;

//     // Update DataSiswa in transaction
//     const result = await prisma.$transaction(async (tx) => {
//       // Update DataSiswa
//       const updatedDataSiswa = await tx.dataSiswa.update({
//         where: { id: pendaftarId },
//         data: {
//           ...dataSiswaUpdate,
//           updatedAt: new Date()
//         }
//       });

//       // Update DataOrangTua if provided
//       if (dataOrangTua) {
//         await tx.dataOrangTua.update({
//           where: { dataSiswaId: pendaftarId },
//           data: {
//             ...dataOrangTua,
//             updatedAt: new Date()
//           }
//         });
//       }

//       // Update DataTambahan if provided
//       if (dataTambahan) {
//         await tx.dataTambahan.update({
//           where: { dataSiswaId: pendaftarId },
//           data: {
//             ...dataTambahan,
//             updatedAt: new Date()
//           }
//         });
//       }

//       // Update Dokumen if provided
//       if (dokumen) {
//         await tx.dokumen.update({
//           where: { dataSiswaId: pendaftarId },
//           data: {
//             ...dokumen,
//             updatedAt: new Date()
//           }
//         });
//       }

//       return updatedDataSiswa;
//     });

//     console.log(`✏️ Pendaftar updated by ${session.user.email}: ID #${pendaftarId}`);

//     return NextResponse.json({
//       success: true,
//       message: 'Data pendaftar berhasil diupdate',
//       data: result
//     });

//   } catch (error: any) {
//     console.error('Error updating pendaftar:', error);
//     return NextResponse.json(
//       { 
//         success: false, 
//         message: 'Internal server error',
//         error: error.message 
//       },
//       { status: 500 }
//     );
//   }
// }
// app/api/panitiappdb/pendaftar/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// FUNGSI GET (Sudah Anda perbaiki dengan benar)
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const pendaftarId = parseInt(id);
    
    if (isNaN(pendaftarId)) {
      return NextResponse.json(
        { success: false, message: 'ID pendaftar tidak valid' },
        { status: 400 }
      );
    }

    const dataSiswa = await prisma.dataSiswa.findUnique({
      where: { id: pendaftarId },
      include: {
        user: {
          select: {
            name: true,
            email: true
          }
        },
        dataOrangTua: true,
        dataTambahan: true,
        dokumen: true
      }
    });

    if (!dataSiswa) {
      return NextResponse.json(
        { success: false, message: 'Data pendaftar tidak ditemukan' },
        { status: 404 }
      );
    }

    const formattedData = {
      id: dataSiswa.id,
      noPendaftaran: dataSiswa.noPendaftaran,
      status: dataSiswa.status,
      namaLengkap: dataSiswa.namaLengkap,
      jenisKelamin: dataSiswa.jenisKelamin,
      tempatLahir: dataSiswa.tempatLahir,
      tanggalLahir: dataSiswa.tanggalLahir,
      nisn: dataSiswa.nisn,
      agama: dataSiswa.agama,
      alamatLengkap: dataSiswa.alamatLengkap,
      desaNagari: dataSiswa.desaNagari,
      kecamatan: dataSiswa.kecamatan,
      kabupatenKota: dataSiswa.kabupatenKota,
      nomorHpAktif: dataSiswa.nomorHpAktif,
      asalSekolah: dataSiswa.asalSekolah,
      nomorIjazah: dataSiswa.nomorIjazah,
      tahunLulus: dataSiswa.tahunLulus,
      jumlahSaudaraKandung: dataSiswa.jumlahSaudaraKandung,
      createdAt: dataSiswa.createdAt,
      user: dataSiswa.user,
      // Data Orang Tua
      namaAyah: dataSiswa.dataOrangTua?.namaAyah,
      pekerjaanAyah: dataSiswa.dataOrangTua?.pekerjaanAyah,
      pendidikanAyah: dataSiswa.dataOrangTua?.pendidikanAyah,
      noHpAyah: dataSiswa.dataOrangTua?.noHpAyah,
      alamatAyah: dataSiswa.dataOrangTua?.alamatAyah,
      namaIbu: dataSiswa.dataOrangTua?.namaIbu,
      pekerjaanIbu: dataSiswa.dataOrangTua?.pekerjaanIbu,
      pendidikanIbu: dataSiswa.dataOrangTua?.pendidikanIbu,
      noHpIbu: dataSiswa.dataOrangTua?.noHpIbu,
      alamatIbu: dataSiswa.dataOrangTua?.alamatIbu,
      namaWali: dataSiswa.dataOrangTua?.namaWali,
      pekerjaanWali: dataSiswa.dataOrangTua?.pekerjaanWali,
      pendidikanWali: dataSiswa.dataOrangTua?.pendidikanWali,
      noHpWali: dataSiswa.dataOrangTua?.noHpWali,
      alamatWali: dataSiswa.dataOrangTua?.alamatWali,
      // Data Tambahan
      tinggalBersama: dataSiswa.dataTambahan?.tinggalBersama,
      jarakRumahKeMadrasah: dataSiswa.dataTambahan?.jarakRumahKeMadrasah,
      transportasiKeMadrasah: dataSiswa.dataTambahan?.transportasiKeMadrasah,
      hafalanAlQuran: dataSiswa.dataTambahan?.hafalanAlQuran,
      prestasiYangPernahDiraih: dataSiswa.dataTambahan?.prestasiYangPernahDiraih,
      // Dokumen
      fotoIjazah: dataSiswa.dokumen?.fotoIjazah,
      fotoSKHU: dataSiswa.dokumen?.fotoSKHU,
      fotoAktaKelahiran: dataSiswa.dokumen?.fotoAktaKelahiran,
      fotoKartuKeluarga: dataSiswa.dokumen?.fotoKartuKeluarga,
      pasFoto: dataSiswa.dokumen?.pasFoto,
      fotoKTPOrangTua: dataSiswa.dokumen?.fotoKTPOrangTua
    };

    return NextResponse.json({
      success: true,
      data: formattedData
    });
  } catch (error) {
    console.error('Error fetching detail pendaftar:', error);
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan saat mengambil data' },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}

// FUNGSI PATCH (Perlu diperbaiki dengan cara yang sama)
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> } // 1. Tipe params adalah Promise
) {
  try {
    // 2. Await params untuk mendapatkan id
    const { id } = await params;
    const { status } = await request.json();
    
    const pendaftarId = parseInt(id);
    
    if (isNaN(pendaftarId)) {
      return NextResponse.json(
        { success: false, message: 'ID pendaftar tidak valid' },
        { status: 400 }
      );
    }

    if (!['DITERIMA', 'DITOLAK'].includes(status)) {
      return NextResponse.json(
        { success: false, message: 'Status tidak valid' },
        { status: 400 }
      );
    }

    const updatedDataSiswa = await prisma.dataSiswa.update({
      where: { id: pendaftarId },
      data: { status }
    });

    return NextResponse.json({
      success: true,
      message: `Status berhasil diubah menjadi ${status}`,
      data: updatedDataSiswa
    });
  } catch (error) {
    console.error('Error updating status:', error);
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan saat mengupdate status' },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}