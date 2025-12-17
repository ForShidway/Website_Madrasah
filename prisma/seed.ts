import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

async function muatDataJson(namaFile: string) {
  const filePath = path.join(process.cwd(), 'prisma', 'seed-data', namaFile);
  const fileContents = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(fileContents);
}

async function main() {
  console.log('Memulai seeding data...');

  // ========== SEED ADMIN ==========
  const dataAdmin = await muatDataJson('admin.json');
  for (const admin of dataAdmin) {
    const hashedPassword = await bcrypt.hash(admin.password, 10);

    await prisma.user.upsert({
      where: { email: admin.email },
      update: {
        name: admin.name,
        password: hashedPassword,
        role: admin.role,
      },
      create: {
        name: admin.name,
        email: admin.email,
        password: hashedPassword,
        role: admin.role,
      },
    });

    console.log(`Membuat/memperbarui akun admin: ${admin.email}`);
  }

  // ========== SEED CALON SISWA ==========
  const dataCalonSiswa = await muatDataJson('calonsiswa.json');
  for (const calon of dataCalonSiswa) {
    const hashedPassword = await bcrypt.hash(calon.password, 10);

    await prisma.user.upsert({
      where: { email: calon.email },
      update: {
        name: calon.name,
        password: hashedPassword,
        role: calon.role,
      },
      create: {
        name: calon.name,
        email: calon.email,
        password: hashedPassword,
        role: calon.role,
      },
    });

    console.log(`Membuat/memperbarui akun calon siswa: ${calon.email}`);
  }

  // ========== SEED PANITIA ==========
  const dataPanitia = await muatDataJson('panitiappdb.json');
  for (const panitia of dataPanitia) {
    const hashedPassword = await bcrypt.hash(panitia.password, 10);

    await prisma.user.upsert({
      where: { email: panitia.email },
      update: {
        name: panitia.name,
        password: hashedPassword,
        role: panitia.role,
      },
      create: {
        name: panitia.name,
        email: panitia.email,
        password: hashedPassword,
        role: panitia.role,
      },
    });

    console.log(`Membuat/memperbarui akun panitia PPDB: ${panitia.email}`);
  }

  // ========== SEED BERITA ==========
  try {
    const dataBerita = await muatDataJson('berita.json');

    // Cek admin sebagai author
    const adminUser = await prisma.user.findFirst({
      where: { role: 'ADMIN' },
    });

    if (!adminUser) {
      console.error('Tidak ada user dengan role ADMIN! Seeding berita dibatalkan.');
    } else {
      for (const b of dataBerita) {
        const existing = await prisma.berita.findFirst({
          where: { judul: b.judul },
        });

        if (!existing) {
          await prisma.berita.create({
            data: {
              judul: b.judul,
              isiBerita: b.isiBerita,
              gambar: b.gambar || null,
              dokumenPdf: b.dokumenPdf || null,
              tanggal: b.tanggal ? new Date(b.tanggal) : new Date(),
              authorId: adminUser.id,
              createdAt: b.createdAt ? new Date(b.createdAt) : new Date(),
              updatedAt: b.updatedAt ? new Date(b.updatedAt) : new Date(),
            },
          });

          console.log(`Berita dibuat: ${b.judul}`);
        } else {
          console.log(`Berita sudah ada, dilewati: ${b.judul}`);
        }
      }
    }
  } catch (error) {
    console.error('Gagal melakukan seeding berita:', error);
  }

// ========== SEED GURU ==========
  try {
    const dataGuru = await muatDataJson('guru.json');

    for (const g of dataGuru) {
      const existing = await prisma.guru.findFirst({
        where: {
          namaLengkap: g.namaLengkap,
          mataPelajaran: g.mataPelajaran,
        },
      });

      if (!existing) {
        await prisma.guru.create({
          data: {
            namaLengkap: g.namaLengkap,
            mataPelajaran: g.mataPelajaran,
            foto: null, // nanti diisi via admin panel
          },
        });
        console.log(`Guru ditambahkan: ${g.namaLengkap} - ${g.mataPelajaran}`);
      } else {
        console.log(`Guru sudah ada: ${g.namaLengkap}`);
      }
    }

    console.log(`Seed guru selesai! (${dataGuru.length} guru diproses)`);
  } catch (error) {
    console.error('Gagal seed guru:', error);
  }

  // ========== SEED PENGATURAN PPDB ==========
  console.log('Memastikan pengaturan PPDB...');
  await prisma.pengaturanPpdb.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      status: 'DITUTUP',
    },
  });
  console.log('Pengaturan PPDB dipastikan ada (default: DITUTUP).');


  // === Jika semuanya aman, log selesai ===
  console.log('Seeding data selesai!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

  // npx prisma db seed