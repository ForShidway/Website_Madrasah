//app/api/pendaftaran/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';;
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
    
    if (!session || session.user.role !== 'CALONSISWA') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();

    // Check if user already submitted
    const existingPendaftar = await prisma.pendaftar.findFirst({
      where: { userId: session.user.id }
    });

    if (existingPendaftar) {
      return NextResponse.json(
        { success: false, message: 'Anda sudah melakukan pendaftaran sebelumnya' },
        { status: 400 }
      );
    }

    // Create pendaftar
    const pendaftar = await prisma.pendaftar.create({
      data: {
        userId: session.user.id,
        noPendaftaran: generateNoPendaftaran(),
        status: 'PENDING',
        
        // Data Siswa
        namaLengkap: body.dataSiswa.namaLengkap,
        jenisKelamin: body.dataSiswa.jenisKelamin,
        tempatLahir: body.dataSiswa.tempatLahir,
        tanggalLahir: new Date(body.dataSiswa.tanggalLahir),
        nisn: body.dataSiswa.nisn,
        agama: body.dataSiswa.agama,
        alamatLengkap: body.dataSiswa.alamatLengkap,
        desaNagari: body.dataSiswa.desaNagari,
        kecamatan: body.dataSiswa.kecamatan,
        kabupatenKota: body.dataSiswa.kabupatenKota,
        nomorHpAktif: body.dataSiswa.nomorHpAktif,
        asalSekolah: body.dataSiswa.asalSekolah,
        nomorIjazah: body.dataSiswa.nomorIjazah,
        tahunLulus: body.dataSiswa.tahunLulus,
        jumlahSaudaraKandung: parseInt(body.dataSiswa.jumlahSaudaraKandung) || 0,
        
        // Data Orang Tua
        namaAyah: body.dataOrangTua.ayah.namaLengkap,
        pekerjaanAyah: body.dataOrangTua.ayah.pekerjaan,
        pendidikanAyah: body.dataOrangTua.ayah.pendidikanTerakhir,
        noHpAyah: body.dataOrangTua.ayah.noHp,
        alamatAyah: body.dataOrangTua.ayah.alamatLengkap,
        
        namaIbu: body.dataOrangTua.ibu.namaLengkap,
        pekerjaanIbu: body.dataOrangTua.ibu.pekerjaan,
        pendidikanIbu: body.dataOrangTua.ibu.pendidikanTerakhir,
        noHpIbu: body.dataOrangTua.ibu.noHp,
        alamatIbu: body.dataOrangTua.ibu.alamatLengkap,
        
        namaWali: body.dataOrangTua.wali.namaLengkap || null,
        pekerjaanWali: body.dataOrangTua.wali.pekerjaan || null,
        pendidikanWali: body.dataOrangTua.wali.pendidikanTerakhir || null,
        noHpWali: body.dataOrangTua.wali.noHp || null,
        alamatWali: body.dataOrangTua.wali.alamatLengkap || null,
        
        // Data Tambahan
        tinggalBersama: body.dataTambahan.tinggalBersama,
        jarakRumahKeMadrasah: body.dataTambahan.jarakRumahKeMadrasah,
        transportasiKeMadrasah: body.dataTambahan.transportasiKeMadrasah,
        hafalanAlQuran: body.dataTambahan.hafalanAlQuran,
        prestasiYangPernahDiraih: body.dataTambahan.prestasiYangPernahDiraih,
        
        // Dokumen (URL dari upload)
        fotoIjazah: body.dokumen.ijazahSD,
        fotoSKHU: body.dokumen.skhu,
        fotoAktaKelahiran: body.dokumen.aktaKelahiran,
        fotoKartuKeluarga: body.dokumen.kartuKeluarga,
        pasFoto: body.dokumen.pasFoto,
        fotoKTPOrangTua: body.dokumen.ktpOrangTua
      }
    });

    return NextResponse.json({
      success: true,
      message: 'Pendaftaran berhasil dikirim',
      data: {
        noPendaftaran: pendaftar.noPendaftaran,
        id: pendaftar.id
      }
    });
  } catch (error) {
    console.error('Error creating pendaftar:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}

// GET current user pendaftaran
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || session.user.role !== 'CALONSISWA') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const pendaftar = await prisma.pendaftar.findFirst({
      where: { userId: session.user.id }
    });

    return NextResponse.json({
      success: true,
      data: pendaftar
    });
  } catch (error) {
    console.error('Error fetching pendaftar:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}