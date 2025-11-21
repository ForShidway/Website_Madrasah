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
    if (!session || !session.user || !session.user.email) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    // 2. Get user from DB
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (!user) {
      return NextResponse.json({ success: false, message: 'User not found' }, { status: 404 });
    }

    // 3. Parse FormData (pastikan request dikirim sebagai multipart/form-data)
    const formData = await req.formData();

    // 4. Extract JSON parts safely
    const dataSiswaEntry = formData.get('dataSiswa');
    const dataOrangTuaEntry = formData.get('dataOrangTua');
    const dataTambahanEntry = formData.get('dataTambahan');

    if (!dataSiswaEntry || !dataOrangTuaEntry || !dataTambahanEntry) {
      return NextResponse.json({ success: false, message: 'Data form tidak lengkap' }, { status: 400 });
    }

    // dataSiswaEntry etc mungkin berupa string
    const dataSiswaJson = typeof dataSiswaEntry === 'string' ? dataSiswaEntry : String(dataSiswaEntry);
    const dataOrangTuaJson = typeof dataOrangTuaEntry === 'string' ? dataOrangTuaEntry : String(dataOrangTuaEntry);
    const dataTambahanJson = typeof dataTambahanEntry === 'string' ? dataTambahanEntry : String(dataTambahanEntry);

    let dataSiswa: any;
    let dataOrangTua: any;
    let dataTambahan: any;

    try {
      dataSiswa = JSON.parse(dataSiswaJson);
      dataOrangTua = JSON.parse(dataOrangTuaJson);
      dataTambahan = JSON.parse(dataTambahanJson);
    } catch (err) {
      return NextResponse.json({ success: false, message: 'Format JSON tidak valid' }, { status: 400 });
    }

    // 5. Check if user already has DataSiswa
    const existingDataSiswa = await prisma.dataSiswa.findUnique({
      where: { userId: user.id },
    });

    if (existingDataSiswa) {
      return NextResponse.json({ success: false, message: 'Anda sudah pernah mendaftar' }, { status: 400 });
    }

    // 6. Upload dokumen files
    const uploadedDokumen: Record<string, string | undefined> = {};
    const dokumenFields = [
      'ijazahSD',
      'skhu',
      'aktaKelahiran',
      'kartuKeluarga',
      'pasFoto',
      'ktpOrangTua',
    ];

    for (const field of dokumenFields) {
      const entry = formData.get(field);
      // formData.get may return File or string, ensure it's a File-like object
      if (entry && typeof (entry as any).arrayBuffer === 'function') {
        const file = entry as File;
        if (file.size && file.size > 0) {
          uploadedDokumen[field] = await uploadFile(file, 'dokumen');
        }
      }
    }

    // 7. Start transaction (create DataSiswa, DataOrangTua, DataTambahan, Dokumen)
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
          jumlahSaudaraKandung: dataSiswa.jumlahSaudaraKandung ? parseInt(String(dataSiswa.jumlahSaudaraKandung)) : null,
          status: 'PENDING',
        },
      });

      // Create DataOrangTua
      // NOTE: sesuai schema DataOrangTua hanya memiliki dataSiswaId (unique) dan fields orang tua/wali
      await tx.dataOrangTua.create({
        data: {
          dataSiswaId: dataSiswaRecord.id,
          // Ayah
          namaAyah: dataOrangTua?.ayah?.namaLengkap || null,
          pekerjaanAyah: dataOrangTua?.ayah?.pekerjaan || null,
          pendidikanAyah: dataOrangTua?.ayah?.pendidikanTerakhir || null,
          noHpAyah: dataOrangTua?.ayah?.noHp || null,
          alamatAyah: dataOrangTua?.ayah?.alamatLengkap || null,
          // Ibu
          namaIbu: dataOrangTua?.ibu?.namaLengkap || null,
          pekerjaanIbu: dataOrangTua?.ibu?.pekerjaan || null,
          pendidikanIbu: dataOrangTua?.ibu?.pendidikanTerakhir || null,
          noHpIbu: dataOrangTua?.ibu?.noHp || null,
          alamatIbu: dataOrangTua?.ibu?.alamatLengkap || null,
          // Wali
          namaWali: dataOrangTua?.wali?.namaLengkap || null,
          pekerjaanWali: dataOrangTua?.wali?.pekerjaan || null,
          pendidikanWali: dataOrangTua?.wali?.pendidikanTerakhir || null,
          noHpWali: dataOrangTua?.wali?.noHp || null,
          alamatWali: dataOrangTua?.wali?.alamatLengkap || null,
        },
      });

      // Create DataTambahan
      await tx.dataTambahan.create({
        data: {
          dataSiswaId: dataSiswaRecord.id,
          tinggalBersama: dataTambahan?.tinggalBersama || null,
          jarakRumahKeMadrasah: dataTambahan?.jarakRumahKeMadrasah || null,
          transportasiKeMadrasah: dataTambahan?.transportasiKeMadrasah || null,
          hafalanAlQuran: dataTambahan?.hafalanAlQuran || null,
          prestasiYangPernahDiraih: dataTambahan?.prestasiYangPernahDiraih || null,
        },
      });

      // Create Dokumen
      await tx.dokumen.create({
        data: {
          dataSiswaId: dataSiswaRecord.id,
          fotoIjazah: uploadedDokumen.ijazahSD || null,
          fotoSKHU: uploadedDokumen.skhu || null,
          fotoAktaKelahiran: uploadedDokumen.aktaKelahiran || null,
          fotoKartuKeluarga: uploadedDokumen.kartuKeluarga || null,
          pasFoto: uploadedDokumen.pasFoto || null,
          fotoKTPOrangTua: uploadedDokumen.ktpOrangTua || null,
          pernyataanSetuju: true,
        },
      });

      // Return the created data siswa record (including noPendaftaran)
      return { id: dataSiswaRecord.id, noPendaftaran };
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
        error: error?.message || String(error),
      },
      { status: 500 }
    );
  } finally {
    // Optional: disconnect Prisma (avoid too many open handles in dev)
    // await prisma.$disconnect(); // uncomment if you manage connection lifecycle here
  }
}
