// scripts/fix-document-paths.js
const { PrismaClient } = require('@prisma/client');
const { existsSync } = require('fs');
const { join } = require('path');

const prisma = new PrismaClient();

async function fixDocumentPaths() {
  console.log('🔧 Memperbaiki path dokumen (Normalisasi backslash -> forward slash)...');

  try {
    const dokumenRecords = await prisma.dokumen.findMany({
      select: {
        id: true,
        fotoIjazah: true,
        fotoSKHU: true,
        fotoAktaKelahiran: true,
        fotoKartuKeluarga: true,
        pasFoto: true,
        fotoKTPOrangTua: true,
        dataSiswa: {
          select: {
            noPendaftaran: true,
            namaLengkap: true,
          }
        }
      }
    });

    if (dokumenRecords.length === 0) {
      console.log('✅ Semua path dokumen sudah benar. Tidak ada yang perlu diperbaiki.');
      return;
    }

    console.log(`📝 Ditemukan ${dokumenRecords.length} record. Memeriksa dan memperbaiki...`);

    let totalFixed = 0;
    const uploadsDir = join(process.cwd(), 'public');

    for (const doc of dokumenRecords) {
      const fieldsToCheck = [
        { name: 'Ijazah', path: doc.fotoIjazah, field: 'fotoIjazah' },
        { name: 'SKHU', path: doc.fotoSKHU, field: 'fotoSKHU' },
        { name: 'Akta Kelahiran', path: doc.fotoAktaKelahiran, field: 'fotoAktaKelahiran' },
        { name: 'Kartu Keluarga', path: doc.fotoKartuKeluarga, field: 'fotoKartuKeluarga' },
        { name: 'Pas Foto', path: doc.pasFoto, field: 'pasFoto' },
        { name: 'KTP Orang Tua', path: doc.fotoKTPOrangTua, field: 'fotoKTPOrangTua' },
      ];

      const updateData = {};
      let needsUpdate = false;

      for (const field of fieldsToCheck) {
        if (field.path) {
          // PERBAIKAN PENTING: Ganti semua backslash dengan forward slash
          let normalizedPath = field.path.replace(/\\/g, '/');

          // Pastikan dimulai dengan 'uploads/' jika belum
          if (!normalizedPath.startsWith('uploads/')) {
            normalizedPath = `uploads/${normalizedPath}`;
          }

          // Hapus 'uploads/' duplikat jika ada
          if (normalizedPath.startsWith('uploads/uploads/')) {
            normalizedPath = normalizedPath.substring(9); // Hapus 'uploads/' pertama
          }

          // Jika path yang dinormalisasi berbeda dengan path asli, perlu update
          if (normalizedPath !== field.path) {
            updateData[field.field] = normalizedPath;
            needsUpdate = true;
            
            console.log(`🔧 ID: ${doc.id} | No. Pendaftaran: ${doc.dataSiswa.noPendaftaran} | Nama: ${doc.dataSiswa.namaLengkap}`);
            console.log(`   - Memperbaiki ${field.name}: "${field.path}"`);
            console.log(`   - Menjadi: "${normalizedPath}"`);
          }
        }
      }

      if (needsUpdate) {
        await prisma.dokumen.update({
          where: { id: doc.id },
          data: updateData
        });
        totalFixed++;
        console.log(`✅ Record ID ${doc.id} berhasil diperbaiki.`);
      }
    }

    if (totalFixed === 0) {
      console.log('✅ Semua path dokumen sudah benar. Tidak ada yang perlu diperbaiki.');
    } else {
      console.log(`🎉 Selesai! Total ${totalFixed} record dokumen berhasil dinormalisasi.`);
    }

  } catch (error) {
    console.error('❌ Terjadi kesalahan saat memperbaiki path dokumen:', error);
  } finally {
    await prisma.$disconnect();
    console.log('🔌 Koneksi database ditutup.');
  }
}

fixDocumentPaths();