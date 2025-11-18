// app/api/pendaftaran/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Generate nomor pendaftaran
function generateNoPendaftaran(): string {
  const year = new Date().getFullYear();
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `PPDB${year}${random}`;
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || !session.user || session.user.role !== 'CALONSISWA') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Get user ID from session
    const user = await prisma.user.findUnique({
      where: { email: session.user.email! },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, message: 'User not found' },
        { status: 404 }
      );
    }

    const body = await request.json();

    // Check if user already submitted
    const existingPendaftar = await prisma.dataSiswa.findUnique({
      where: { userId: user.id }
    });

    if (existingPendaftar) {
      return NextResponse.json(
        { success: false, message: 'Anda sudah melakukan pendaftaran sebelumnya' },
        { status: 400 }
      );
    }

    // Generate nomor pendaftaran
    const noPendaftaran = generateNoPendaftaran();

    // Start transaction to create all related records
    const result = await prisma.$transaction(async (tx) => {
      // Create DataSiswa
      const dataSiswa = await tx.dataSiswa.create({
        data: {
          userId: user.id,
          noPendaftaran,
          status: 'PENDING',
          
          // Data Siswa
          namaLengkap: body.dataSiswa.namaLengkap,
          jenisKelamin: body.dataSiswa.jenisKelamin,
          tempatLahir: body.dataSiswa.tempatLahir,
          tanggalLahir: new Date(body.dataSiswa.tanggalLahir),
          nisn: body.dataSiswa.nisn || null,
          agama: body.dataSiswa.agama,
          alamatLengkap: body.dataSiswa.alamatLengkap,
          desaNagari: body.dataSiswa.desaNagari,
          kecamatan: body.dataSiswa.kecamatan,
          kabupatenKota: body.dataSiswa.kabupatenKota,
          nomorHpAktif: body.dataSiswa.nomorHpAktif,
          asalSekolah: body.dataSiswa.asalSekolah,
          nomorIjazah: body.dataSiswa.nomorIjazah || null,
          tahunLulus: body.dataSiswa.tahunLulus,
          jumlahSaudaraKandung: parseInt(body.dataSiswa.jumlahSaudaraKandung) || null,
        },
      });

      // Create DataOrangTua
      await tx.dataOrangTua.create({
        data: {
          userId: user.id,
          dataSiswaId: dataSiswa.id,
          nisn: body.dataSiswa.nisn || null,
          namaLengkap: body.dataSiswa.namaLengkap,
          
          // Data Ayah
          namaAyah: body.dataOrangTua.ayah.namaLengkap,
          pekerjaanAyah: body.dataOrangTua.ayah.pekerjaan,
          pendidikanAyah: body.dataOrangTua.ayah.pendidikanTerakhir,
          noHpAyah: body.dataOrangTua.ayah.noHp,
          alamatAyah: body.dataOrangTua.ayah.alamatLengkap,
          
          // Data Ibu
          namaIbu: body.dataOrangTua.ibu.namaLengkap,
          pekerjaanIbu: body.dataOrangTua.ibu.pekerjaan,
          pendidikanIbu: body.dataOrangTua.ibu.pendidikanTerakhir,
          noHpIbu: body.dataOrangTua.ibu.noHp,
          alamatIbu: body.dataOrangTua.ibu.alamatLengkap,
          
          // Data Wali
          namaWali: body.dataOrangTua.wali.namaLengkap || null,
          pekerjaanWali: body.dataOrangTua.wali.pekerjaan || null,
          pendidikanWali: body.dataOrangTua.wali.pendidikanTerakhir || null,
          noHpWali: body.dataOrangTua.wali.noHp || null,
          alamatWali: body.dataOrangTua.wali.alamatLengkap || null,
        },
      });

      // Create DataTambahan
      await tx.dataTambahan.create({
        data: {
          userId: user.id,
          dataSiswaId: dataSiswa.id,
          nisn: body.dataSiswa.nisn || null,
          namaLengkap: body.dataSiswa.namaLengkap,
          
          // Data Tambahan
          tinggalBersama: body.dataTambahan.tinggalBersama,
          jarakRumahKeMadrasah: body.dataTambahan.jarakRumahKeMadrasah,
          transportasiKeMadrasah: body.dataTambahan.transportasiKeMadrasah,
          hafalanAlQuran: body.dataTambahan.hafalanAlQuran,
          prestasiYangPernahDiraih: body.dataTambahan.prestasiYangPernahDiraih,
        },
      });

      // Create Dokumen (if document URLs are provided)
      if (body.dokumen) {
        await tx.dokumen.create({
          data: {
            userId: user.id,
            dataSiswaId: dataSiswa.id,
            nisn: body.dataSiswa.nisn || null,
            namaLengkap: body.dataSiswa.namaLengkap,
            
            // Dokumen URLs
            fotoIjazah: body.dokumen.ijazahSD || null,
            fotoSKHU: body.dokumen.skhu || null,
            fotoAktaKelahiran: body.dokumen.aktaKelahiran || null,
            fotoKartuKeluarga: body.dokumen.kartuKeluarga || null,
            pasFoto: body.dokumen.pasFoto || null,
            fotoKTPOrangTua: body.dokumen.ktpOrangTua || null,
            pernyataanSetuju: body.dokumen.pernyataanSetuju || false,
          },
        });
      }

      return dataSiswa;
    });

    return NextResponse.json({
      success: true,
      message: 'Pendaftaran berhasil dikirim',
      data: {
        noPendaftaran: result.noPendaftaran,
        id: result.id
      }
    });
  } catch (error: any) {
    console.error('Error creating pendaftar:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Internal server error',
        error: error.message 
      },
      { status: 500 }
    );
  }
}

// GET current user pendaftaran
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || !session.user || session.user.role !== 'CALONSISWA') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Get user ID from session
    const user = await prisma.user.findUnique({
      where: { email: session.user.email! },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, message: 'User not found' },
        { status: 404 }
      );
    }

    // Get all related data for the user
    const dataSiswa = await prisma.dataSiswa.findUnique({
      where: { userId: user.id },
      include: {
        dataOrangTua: true,
        dataTambahan: true,
        dokumen: true,
      },
    });

    return NextResponse.json({
      success: true,
      data: dataSiswa
    });
  } catch (error: any) {
    console.error('Error fetching pendaftar:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Internal server error',
        error: error.message 
      },
      { status: 500 }
    );
  }
}