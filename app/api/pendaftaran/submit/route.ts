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

    // 4. Extract data siswa dari JSON string
    const dataSiswaJson = formData.get('dataSiswa') as string;
    const dataOrangTuaJson = formData.get('dataOrangTua') as string;
    const dataTambahanJson = formData.get('dataTambahan') as string;

    if (!dataSiswaJson || !dataOrangTuaJson || !dataTambahanJson) {
      return NextResponse.json(
        { success: false, message: 'Data form tidak lengkap' },
        { status: 400 }
      );
    }

    const dataSiswa = JSON.parse(dataSiswaJson);
    const dataOrangTua = JSON.parse(dataOrangTuaJson);
    const dataTambahan = JSON.parse(dataTambahanJson);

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
      'ijazahSD',
      'skhu',
      'aktaKelahiran',
      'kartuKeluarga',
      'pasFoto',
      'ktpOrangTua',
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
      const dataSiswaRecord = await tx.dataSiswa.create({
        data: {
          userId: user.id,
          noPendaftaran,
          namaLengkap: dataSiswa.namaLengkap,
          jenisKelamin: dataSiswa.jenisKelamin,
          tempatLahir: dataSiswa.tempatLahir,
          tanggalLahir: new Date(dataSiswa.tanggalLahir),
          nisn: dataSiswa.nisn || null,
          agama: dataSiswa.agama,
          alamatLengkap: dataSiswa.alamatLengkap,
          desaNagari: dataSiswa.desaNagari,
          kecamatan: dataSiswa.kecamatan,
          kabupatenKota: dataSiswa.kabupatenKota,
          nomorHpAktif: dataSiswa.nomorHpAktif,
          asalSekolah: dataSiswa.asalSekolah,
          nomorIjazah: dataSiswa.nomorIjazah || null,
          tahunLulus: dataSiswa.tahunLulus,
          jumlahSaudaraKandung: parseInt(dataSiswa.jumlahSaudaraKandung) || null,
          status: 'PENDING',
        },
      });

      // Create DataOrangTua
      await tx.dataOrangTua.create({
        data: {
          userId: user.id,
          dataSiswaId: dataSiswaRecord.id,
          nisn: dataSiswa.nisn || null,
          namaLengkap: dataSiswa.namaLengkap,
          namaAyah: dataOrangTua.ayah.namaLengkap,
          pekerjaanAyah: dataOrangTua.ayah.pekerjaan,
          pendidikanAyah: dataOrangTua.ayah.pendidikanTerakhir,
          noHpAyah: dataOrangTua.ayah.noHp,
          alamatAyah: dataOrangTua.ayah.alamatLengkap,
          namaIbu: dataOrangTua.ibu.namaLengkap,
          pekerjaanIbu: dataOrangTua.ibu.pekerjaan,
          pendidikanIbu: dataOrangTua.ibu.pendidikanTerakhir,
          noHpIbu: dataOrangTua.ibu.noHp,
          alamatIbu: dataOrangTua.ibu.alamatLengkap,
          namaWali: dataOrangTua.wali.namaLengkap,
          pekerjaanWali: dataOrangTua.wali.pekerjaan,
          pendidikanWali: dataOrangTua.wali.pendidikanTerakhir,
          noHpWali: dataOrangTua.wali.noHp,
          alamatWali: dataOrangTua.wali.alamatLengkap,
        },
      });

      // Create DataTambahan
      await tx.dataTambahan.create({
        data: {
          userId: user.id,
          dataSiswaId: dataSiswaRecord.id,
          nisn: dataSiswa.nisn || null,
          namaLengkap: dataSiswa.namaLengkap,
          tinggalBersama: dataTambahan.tinggalBersama,
          jarakRumahKeMadrasah: dataTambahan.jarakRumahKeMadrasah,
          transportasiKeMadrasah: dataTambahan.transportasiKeMadrasah,
          hafalanAlQuran: dataTambahan.hafalanAlQuran,
          prestasiYangPernahDiraih: dataTambahan.prestasiYangPernahDiraih,
        },
      });

      // Create Dokumen
      await tx.dokumen.create({
        data: {
          userId: user.id,
          dataSiswaId: dataSiswaRecord.id,
          nisn: dataSiswa.nisn || null,
          namaLengkap: dataSiswa.namaLengkap,
          fotoIjazah: uploadedDokumen.ijazahSD,
          fotoSKHU: uploadedDokumen.skhu,
          fotoAktaKelahiran: uploadedDokumen.aktaKelahiran,
          fotoKartuKeluarga: uploadedDokumen.kartuKeluarga,
          pasFoto: uploadedDokumen.pasFoto,
          fotoKTPOrangTua: uploadedDokumen.ktpOrangTua,
          pernyataanSetuju: true,
        },
      });

      return dataSiswaRecord;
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