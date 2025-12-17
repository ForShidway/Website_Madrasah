// src/app/api/pendaftaran/status/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/src/lib/authOptions';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(req: NextRequest) {
  try {
    // 1. Cek session
    const session = await getServerSession(authOptions);
    if (!session || !session.user?.email) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    // 2. Cari user berdasarkan email
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, message: 'User not found' },
        { status: 404 }
      );
    }

    // 3. Cek apakah sudah ada data pendaftaran
    const dataSiswa = await prisma.dataSiswa.findUnique({
      where: { userId: user.id },
      include: {
        dataOrangTua: true,
        dataTambahan: true,
        dokumen: true,
      },
    });

    if (!dataSiswa) {
      return NextResponse.json({
        success: true,
        sudahDaftar: false,
        message: 'Belum ada data pendaftaran',
      });
    }

    // 4. Sanitize data before formatting
    let sanitizedJarak = null;
    if (dataSiswa.dataTambahan && typeof dataSiswa.dataTambahan.jarakRumahKeMadrasah === 'object' && dataSiswa.dataTambahan.jarakRumahKeMadrasah !== null) {
      // @ts-ignore
      sanitizedJarak = dataSiswa.dataTambahan.jarakRumahKeMadrasah;
    }


    // 5. Format data untuk response
    const responseData = {
      noPendaftaran: dataSiswa.noPendaftaran,
      status: dataSiswa.status,
      dataSiswa: {
        namaLengkap: dataSiswa.namaLengkap,
        jenisKelamin: dataSiswa.jenisKelamin,
        tempatLahir: dataSiswa.tempatLahir,
        tanggalLahir: dataSiswa.tanggalLahir?.toISOString().split('T')[0] || '',
        nisn: dataSiswa.nisn || '',
        agama: dataSiswa.agama,
        alamatLengkap: dataSiswa.alamatLengkap,
        desaNagari: dataSiswa.desaNagari,
        kecamatan: dataSiswa.kecamatan,
        kabupatenKota: dataSiswa.kabupatenKota,
        nomorHpAktif: dataSiswa.nomorHpAktif,
        asalSekolah: dataSiswa.asalSekolah,
        nomorIjazah: dataSiswa.nomorIjazah || '',
        tahunLulus: dataSiswa.tahunLulus,
        jumlahSaudaraKandung: dataSiswa.jumlahSaudaraKandung?.toString() || '',
      },
      dataOrangTua: dataSiswa.dataOrangTua ? {
        ayah: {
          namaLengkap: dataSiswa.dataOrangTua.namaAyah || '',
          pekerjaan: dataSiswa.dataOrangTua.pekerjaanAyah || '',
          pendidikanTerakhir: dataSiswa.dataOrangTua.pendidikanAyah || '',
          noHp: dataSiswa.dataOrangTua.noHpAyah || '',
          alamatLengkap: dataSiswa.dataOrangTua.alamatAyah || '',
        },
        ibu: {
          namaLengkap: dataSiswa.dataOrangTua.namaIbu || '',
          pekerjaan: dataSiswa.dataOrangTua.pekerjaanIbu || '',
          pendidikanTerakhir: dataSiswa.dataOrangTua.pendidikanIbu || '',
          noHp: dataSiswa.dataOrangTua.noHpIbu || '',
          alamatLengkap: dataSiswa.dataOrangTua.alamatIbu || '',
        },
        wali: {
          namaLengkap: dataSiswa.dataOrangTua.namaWali || '',
          pekerjaan: dataSiswa.dataOrangTua.pekerjaanWali || '',
          pendidikanTerakhir: dataSiswa.dataOrangTua.pendidikanWali || '',
          noHp: dataSiswa.dataOrangTua.noHpWali || '',
          alamatLengkap: dataSiswa.dataOrangTua.alamatWali || '',
        },
      } : null,
      dataTambahan: dataSiswa.dataTambahan ? {
        tinggalBersama: dataSiswa.dataTambahan.tinggalBersama || '',
        jarakRumahKeMadrasah: sanitizedJarak,
        transportasiKeMadrasah: dataSiswa.dataTambahan.transportasiKeMadrasah || '',
        hafalanAlQuran: dataSiswa.dataTambahan.hafalanAlQuran || '',
        prestasiYangPernahDiraih: dataSiswa.dataTambahan.prestasiYangPernahDiraih || '',
      } : null,
      tanggalDaftar: dataSiswa.createdAt.toISOString(),
    };

    return NextResponse.json({
      success: true,
      sudahDaftar: true,
      data: responseData,
    });

  } catch (error) {
    console.error('❌ Error checking status:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}