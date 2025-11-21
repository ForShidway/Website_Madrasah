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
  try {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Generate unique filename
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const filename = `${uniqueSuffix}-${file.name.replace(/\s/g, '-')}`;
    const uploadDir = join(process.cwd(), 'public', 'uploads', folder);
    const filepath = join(uploadDir, filename);

    console.log('📁 Upload dir:', uploadDir);
    console.log('📄 File path:', filepath);

    // Create directory if not exists
    await mkdir(uploadDir, { recursive: true });

    // Write file
    await writeFile(filepath, buffer);

    // Return public URL
    return `/uploads/${folder}/${filename}`;
  } catch (error) {
    console.error('❌ Error uploading file:', error);
    throw error;
  }
}

export async function POST(req: NextRequest) {
  console.log('🚀 ========== MULAI PROSES PENDAFTARAN ==========');
  
  try {
    // 1. Check authentication
    console.log('🔐 Step 1: Checking authentication...');
    const session = await getServerSession(authOptions);
    
    if (!session || !session.user || !session.user.email) {
      console.log('❌ Unauthorized - No session');
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }
    console.log('✅ Session found:', session.user.email);

    // 2. Get user from DB
    console.log('👤 Step 2: Getting user from database...');
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (!user) {
      console.log('❌ User not found in database');
      return NextResponse.json({ success: false, message: 'User not found' }, { status: 404 });
    }
    console.log('✅ User found:', { id: user.id, email: user.email, name: user.name });

    // 3. Parse FormData
    console.log('📦 Step 3: Parsing FormData...');
    const formData = await req.formData();
    console.log('✅ FormData parsed successfully');

    // Log all FormData entries
    console.log('📋 FormData entries:');
    for (const [key, value] of formData.entries()) {
      if (value instanceof File) {
        console.log(`  - ${key}: File(${value.name}, ${value.size} bytes)`);
      } else {
        console.log(`  - ${key}: ${typeof value === 'string' ? value.substring(0, 100) + '...' : value}`);
      }
    }

    // 4. Extract JSON parts safely
    console.log('🔍 Step 4: Extracting JSON data...');
    const dataSiswaEntry = formData.get('dataSiswa');
    const dataOrangTuaEntry = formData.get('dataOrangTua');
    const dataTambahanEntry = formData.get('dataTambahan');

    if (!dataSiswaEntry || !dataOrangTuaEntry || !dataTambahanEntry) {
      console.log('❌ Missing form data:', {
        dataSiswa: !!dataSiswaEntry,
        dataOrangTua: !!dataOrangTuaEntry,
        dataTambahan: !!dataTambahanEntry
      });
      return NextResponse.json({ success: false, message: 'Data form tidak lengkap' }, { status: 400 });
    }

    // Convert to string
    const dataSiswaJson = typeof dataSiswaEntry === 'string' ? dataSiswaEntry : String(dataSiswaEntry);
    const dataOrangTuaJson = typeof dataOrangTuaEntry === 'string' ? dataOrangTuaEntry : String(dataOrangTuaEntry);
    const dataTambahanJson = typeof dataTambahanEntry === 'string' ? dataTambahanEntry : String(dataTambahanEntry);

    console.log('📄 Raw JSON strings received:');
    console.log('  - dataSiswa:', dataSiswaJson.substring(0, 100) + '...');
    console.log('  - dataOrangTua:', dataOrangTuaJson.substring(0, 100) + '...');
    console.log('  - dataTambahan:', dataTambahanJson.substring(0, 100) + '...');

    let dataSiswa: any;
    let dataOrangTua: any;
    let dataTambahan: any;

    try {
      dataSiswa = JSON.parse(dataSiswaJson);
      dataOrangTua = JSON.parse(dataOrangTuaJson);
      dataTambahan = JSON.parse(dataTambahanJson);
      console.log('✅ JSON parsed successfully');
    } catch (err) {
      console.error('❌ JSON parse error:', err);
      return NextResponse.json({ success: false, message: 'Format JSON tidak valid' }, { status: 400 });
    }

    // 5. Check if user already has DataSiswa
    console.log('🔍 Step 5: Checking existing registration...');
    const existingDataSiswa = await prisma.dataSiswa.findUnique({
      where: { userId: user.id },
    });

    if (existingDataSiswa) {
      console.log('❌ User already registered:', existingDataSiswa.noPendaftaran);
      return NextResponse.json({ success: false, message: 'Anda sudah pernah mendaftar' }, { status: 400 });
    }
    console.log('✅ No existing registration found');

    // 6. Upload dokumen files
    console.log('📤 Step 6: Uploading documents...');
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
      if (entry && typeof (entry as any).arrayBuffer === 'function') {
        const file = entry as File;
        if (file.size && file.size > 0) {
          console.log(`  📤 Uploading ${field}: ${file.name} (${file.size} bytes)`);
          uploadedDokumen[field] = await uploadFile(file, 'dokumen');
          console.log(`  ✅ Uploaded: ${uploadedDokumen[field]}`);
        }
      }
    }
    console.log('✅ All documents uploaded:', uploadedDokumen);

    // 7. Start transaction
    console.log('💾 Step 7: Saving to database (transaction)...');
    const result = await prisma.$transaction(async (tx) => {
      // Generate nomor pendaftaran
      const noPendaftaran = generateNoPendaftaran();
      console.log('  📝 Generated noPendaftaran:', noPendaftaran);

      // Create DataSiswa
      console.log('  💾 Creating DataSiswa...');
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
      console.log('  ✅ DataSiswa created:', dataSiswaRecord.id);

      // Create DataOrangTua
      console.log('  💾 Creating DataOrangTua...');
      await tx.dataOrangTua.create({
        data: {
          dataSiswaId: dataSiswaRecord.id,
          namaLengkapSiswa: dataSiswaRecord.namaLengkap, // <-- TAMBAHKAN INI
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
      console.log('  ✅ DataOrangTua created');

      // Create DataTambahan
      console.log('  💾 Creating DataTambahan...');
      await tx.dataTambahan.create({
        data: {
          dataSiswaId: dataSiswaRecord.id,
          namaLengkapSiswa: dataSiswaRecord.namaLengkap, // <-- TAMBAHKAN INI
          tinggalBersama: dataTambahan?.tinggalBersama || null,
          jarakRumahKeMadrasah: dataTambahan?.jarakRumahKeMadrasah || null,
          transportasiKeMadrasah: dataTambahan?.transportasiKeMadrasah || null,
          hafalanAlQuran: dataTambahan?.hafalanAlQuran || null,
          prestasiYangPernahDiraih: dataTambahan?.prestasiYangPernahDiraih || null,
        },
      });
      console.log('  ✅ DataTambahan created');

      // Create Dokumen
      console.log('  💾 Creating Dokumen...');
      await tx.dokumen.create({
        data: {
          dataSiswaId: dataSiswaRecord.id,
          namaLengkapSiswa: dataSiswaRecord.namaLengkap, // <-- TAMBAHKAN INI
          fotoIjazah: uploadedDokumen.ijazahSD || null,
          fotoSKHU: uploadedDokumen.skhu || null,
          fotoAktaKelahiran: uploadedDokumen.aktaKelahiran || null,
          fotoKartuKeluarga: uploadedDokumen.kartuKeluarga || null,
          pasFoto: uploadedDokumen.pasFoto || null,
          fotoKTPOrangTua: uploadedDokumen.ktpOrangTua || null,
          pernyataanSetuju: true,
        },
      });
      console.log('  ✅ Dokumen created');

      return { id: dataSiswaRecord.id, noPendaftaran };
    })

    console.log('✅ Transaction completed successfully:', result);
    console.log('🎉 ========== PENDAFTARAN BERHASIL ==========');

    return NextResponse.json({
      success: true,
      message: 'Pendaftaran berhasil dikirim',
      data: {
        noPendaftaran: result.noPendaftaran,
      },
    });
  } catch (error: any) {
    console.error('❌ ========== ERROR ==========');
    console.error('Error type:', error.constructor.name);
    console.error('Error message:', error?.message);
    console.error('Error stack:', error?.stack);
    console.error('Full error:', error);
    
    return NextResponse.json(
      {
        success: false,
        message: 'Gagal mengirim pendaftaran',
        error: error?.message || String(error),
      },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}