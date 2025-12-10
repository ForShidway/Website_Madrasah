import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
// Gunakan instance prisma singleton Anda

import prisma from '@/src/lib/prisma';
import { DataSiswa, DataTambahan } from '@prisma/client';
// Import 'put' dari Vercel Blob
import { put } from '@vercel/blob';

/**
 * 💡 PERBAIKAN: Generator No. Pendaftaran yang lebih aman.
 * Menggunakan 6 digit terakhir dari timestamp untuk menghindari tabrakan Math.random().
 */
function generateNoPendaftaran(): string {
  const year = new Date().getFullYear();
  // Ambil 6 digit terakhir dari timestamp (unik per milidetik)
  const uniqueId = Date.now().toString().slice(-6);
  return `PPDB${year}-${uniqueId}`;
}

/**
 * 💡 PERBAIKAN: Upload File ke Vercel Blob (Cloud Storage).
 * Menggantikan fs.writeFile. Ini penting untuk Vercel/Netlify.
 */
async function uploadFile(file: File): Promise<string> {
  if (!file) {
    throw new Error('No file provided for upload');
  }

  // Buat nama file unik
  const filename = `${Date.now()}-${file.name.replace(/\s/g, '-')}`;

  // Upload ke Vercel Blob
  const blob = await put(filename, file, {
    access: 'public', // Jadikan file dapat diakses publik
  });

  // Kembalikan URL publik dari file
  return blob.url;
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

    // 2. Get user ID (dari email di session)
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

    // Parse data JSON
    const dataSiswa = JSON.parse(dataSiswaJson);
    const dataOrangTua = JSON.parse(dataOrangTuaJson);
    const dataTambahan = JSON.parse(dataTambahanJson);

    // 5. Check if user already has DataSiswa (Pencegahan daftar ganda)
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
        // Panggil helper uploadFile yang baru (ke Vercel Blob)
        uploadedDokumen[field] = await uploadFile(file);
      }
    }

    // 7. Start transaction (Ini sudah benar)
    const result = await prisma.$transaction(async (tx) => {
      // Gunakan generator no pendaftaran yang baru
      const noPendaftaran = generateNoPendaftaran();

      // Create DataSiswa (Ini adalah sumber data utama)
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

      // --- 💡 PERBAIKAN: NORMALISASI ---
      // Hanya simpan relasi (ID), BUKAN nama/nisn lagi.

      // Create DataOrangTua
      await tx.dataOrangTua.create({
        data: {
          dataSiswaId: dataSiswaRecord.id,
          namaLengkapSiswa: dataSiswa.namaLengkap,
          // nisn & namaLengkap DIHAPUS
          namaAyah: dataOrangTua.ayah?.namaLengkap,
          pekerjaanAyah: dataOrangTua.ayah?.pekerjaan,
          pendidikanAyah: dataOrangTua.ayah?.pendidikanTerakhir,
          noHpAyah: dataOrangTua.ayah?.noHp,
          alamatAyah: dataOrangTua.ayah?.alamatLengkap,
          namaIbu: dataOrangTua.ibu?.namaLengkap,
          pekerjaanIbu: dataOrangTua.ibu?.pekerjaan,
          pendidikanIbu: dataOrangTua.ibu?.pendidikanTerakhir,
          noHpIbu: dataOrangTua.ibu?.noHp,
          alamatIbu: dataOrangTua.ibu?.alamatLengkap,
          namaWali: dataOrangTua.wali?.namaLengkap,
          pekerjaanWali: dataOrangTua.wali?.pekerjaan,
          pendidikanWali: dataOrangTua.wali?.pendidikanTerakhir,
          noHpWali: dataOrangTua.wali?.noHp,
          alamatWali: dataOrangTua.wali?.alamatLengkap,
        },
      });

      // Create DataTambahan
      await tx.dataTambahan.create({
        data: {
          dataSiswaId: dataSiswaRecord.id,
          namaLengkapSiswa: dataSiswa.namaLengkap,
          // nisn & namaLengkap DIHAPUS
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
          dataSiswaId: dataSiswaRecord.id,
          namaLengkapSiswa: dataSiswa.namaLengkap,
          // nisn & namaLengkap DIHAPUS
          fotoIjazah: uploadedDokumen.ijazahSD,
          fotoSKHU: uploadedDokumen.skhu,
          fotoAktaKelahiran: uploadedDokumen.aktaKelahiran,
          fotoKartuKeluarga: uploadedDokumen.kartuKeluarga,
          pasFoto: uploadedDokumen.pasFoto,
          fotoKTPOrangTua: uploadedDokumen.ktpOrangTua,
          pernyataanSetuju: true, // Diambil dari frontend
        },
      });

      // Kembalikan data siswa yang baru dibuat
      return dataSiswaRecord;
    });

    // Kirim respon sukses
    return NextResponse.json({
      success: true,
      message: 'Pendaftaran berhasil dikirim',
      data: {
        noPendaftaran: result.noPendaftaran,
      },
    });
  } catch (error: any) {
    console.error('Error submitting pendaftaran:', error);
    
    // Memberikan pesan error yang lebih spesifik jika dari Vercel Blob
    if (error.message.includes('Vercel Blob')) {
         return NextResponse.json(
           {
             success: false,
             message: 'Gagal mengupload file. Pastikan Vercel Blob sudah terkonfigurasi.',
             error: error.message,
           },
           { status: 500 }
         );
    }
    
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