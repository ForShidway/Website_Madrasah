// app/api/pendaftaran/submit/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { PrismaClient } from '@prisma/client';
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';

const prisma = new PrismaClient();

// Helper function untuk generate nomor pendaftaran
function generateNoPendaftaran(): string {
  const year = new Date().getFullYear();
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `PPDB${year}${random}`;
}

// Helper function untuk upload file
async function uploadFile(file: File, folder: string): Promise<string> {
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  // Generate unique filename
  const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
  const filename = `${uniqueSuffix}-${file.name.replace(/\s/g, '-')}`;
  const uploadDir = join(process.cwd(), 'public', 'uploads', folder);
  const filepath = join(uploadDir, filename);

  // Create directory if not exists
  await mkdir(uploadDir, { recursive: true });

  // Write file
  await writeFile(filepath, buffer);

  // Return public URL
  return `/uploads/${folder}/${filename}`;
}

export async function POST(req: NextRequest) {
  try {
    // 1. Check authentication
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    // 2. Get user ID
    const user = await prisma.user.findUnique({
      where: { email: session.user.email! },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, message: 'User not found' },
        { status: 404 }
      );
    }

    // 3. Parse FormData
    const formData = await req.formData();

    // 4. Extract data siswa
    const dataSiswaPayload = {
      namaLengkap: formData.get('namaLengkap') as string,
      jenisKelamin: formData.get('jenisKelamin') as string,
      tempatLahir: formData.get('tempatLahir') as string,
      tanggalLahir: new Date(formData.get('tanggalLahir') as string),
      nisn: formData.get('nisn') as string || null,
      agama: formData.get('agama') as string,
      alamatLengkap: formData.get('alamatLengkap') as string,
      desaNagari: formData.get('desaNagari') as string,
      kecamatan: formData.get('kecamatan') as string,
      kabupatenKota: formData.get('kabupatenKota') as string,
      nomorHpAktif: formData.get('nomorHpAktif') as string,
      asalSekolah: formData.get('asalSekolah') as string,
      nomorIjazah: formData.get('nomorIjazah') as string || null,
      tahunLulus: formData.get('tahunLulus') as string,
      jumlahSaudaraKandung: parseInt(formData.get('jumlahSaudaraKandung') as string) || null,
    };

    // 5. Check if user already has DataSiswa
    const existingDataSiswa = await prisma.dataSiswa.findUnique({
      where: { userId: user.id },
    });

    if (existingDataSiswa) {
      return NextResponse.json(
        { success: false, message: 'Anda sudah pernah mendaftar' },
        { status: 400 }
      );
    }

    // 6. Upload dokumen files
    const uploadedDokumen: any = {};
    const dokumenFields = [
      'fotoIjazah',
      'fotoSKHU',
      'fotoAktaKelahiran',
      'fotoKartuKeluarga',
      'pasFoto',
      'fotoKTPOrangTua',
    ];

    for (const field of dokumenFields) {
      const file = formData.get(field) as File;
      if (file && file.size > 0) {
        uploadedDokumen[field] = await uploadFile(file, 'dokumen');
      }
    }

    // 7. Start transaction
    const result = await prisma.$transaction(async (tx) => {
      // Generate nomor pendaftaran
      const noPendaftaran = generateNoPendaftaran();

      // Create DataSiswa
      const dataSiswa = await tx.dataSiswa.create({
        data: {
          userId: user.id,
          noPendaftaran,
          ...dataSiswaPayload,
          status: 'PENDING',
        },
      });

      // Create DataOrangTua
      await tx.dataOrangTua.create({
        data: {
          userId: user.id,
          dataSiswaId: dataSiswa.id,
          nisn: dataSiswa.nisn,
          namaLengkap: dataSiswa.namaLengkap,
          namaAyah: formData.get('namaAyah') as string || null,
          pekerjaanAyah: formData.get('pekerjaanAyah') as string || null,
          pendidikanAyah: formData.get('pendidikanAyah') as string || null,
          noHpAyah: formData.get('noHpAyah') as string || null,
          alamatAyah: formData.get('alamatAyah') as string || null,
          namaIbu: formData.get('namaIbu') as string || null,
          pekerjaanIbu: formData.get('pekerjaanIbu') as string || null,
          pendidikanIbu: formData.get('pendidikanIbu') as string || null,
          noHpIbu: formData.get('noHpIbu') as string || null,
          alamatIbu: formData.get('alamatIbu') as string || null,
          namaWali: formData.get('namaWali') as string || null,
          pekerjaanWali: formData.get('pekerjaanWali') as string || null,
          pendidikanWali: formData.get('pendidikanWali') as string || null,
          noHpWali: formData.get('noHpWali') as string || null,
          alamatWali: formData.get('alamatWali') as string || null,
        },
      });

      // Create DataTambahan
      await tx.dataTambahan.create({
        data: {
          userId: user.id,
          dataSiswaId: dataSiswa.id,
          nisn: dataSiswa.nisn,
          namaLengkap: dataSiswa.namaLengkap,
          tinggalBersama: formData.get('tinggalBersama') as string || null,
          jarakRumahKeMadrasah: formData.get('jarakRumahKeMadrasah') as string || null,
          transportasiKeMadrasah: formData.get('transportasiKeMadrasah') as string || null,
          hafalanAlQuran: formData.get('hafalanAlQuran') as string || null,
          prestasiYangPernahDiraih: formData.get('prestasiYangPernahDiraih') as string || null,
        },
      });

      // Create Dokumen
      await tx.dokumen.create({
        data: {
          userId: user.id,
          dataSiswaId: dataSiswa.id,
          nisn: dataSiswa.nisn,
          namaLengkap: dataSiswa.namaLengkap,
          ...uploadedDokumen,
          pernyataanSetuju: formData.get('pernyataanSetuju') === 'true',
        },
      });

      return dataSiswa;
    });

    return NextResponse.json({
      success: true,
      message: 'Pendaftaran berhasil dikirim',
      data: {
        noPendaftaran: result.noPendaftaran,
      },
    });
  } catch (error: any) {
    console.error('Error submitting pendaftaran:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Gagal mengirim pendaftaran',
        error: error.message,
      },
      { status: 500 }
    );
  }
}