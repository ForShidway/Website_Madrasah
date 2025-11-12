import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

async function muatDataJson(namaFile: string) {
  const filePath = path.join(__dirname, 'seed-data', namaFile);
  const fileContents = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(fileContents);
}

async function main() {
  console.log('Memulai seeding data...');

  // Hapus user yang ada (opsional, sesuaikan kebutuhan)
  // await prisma.user.deleteMany();
  
  // Muat dan buat akun admin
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
  
  // Muat dan buat akun calon siswa
  const dataCalonSiswa = await muatDataJson('calonsiswa.json');
  for (const calonsiswa of dataCalonSiswa) {
    const hashedPassword = await bcrypt.hash(calonsiswa.password, 10);
    
    await prisma.user.upsert({
      where: { email: calonsiswa.email },
      update: {
        name: calonsiswa.name,
        password: hashedPassword,
        role: calonsiswa.role,
      },
      create: {
        name: calonsiswa.name,
        email: calonsiswa.email,
        password: hashedPassword,
        role: calonsiswa.role,
      },
    });
    
    console.log(`Membuat/memperbarui akun calon siswa: ${calonsiswa.email}`);
  }
  
  // Muat dan buat akun panitia PPDB
  const dataPanitiaPPDB = await muatDataJson('panitiappdb.json');
  for (const panitiappdb of dataPanitiaPPDB) {
    const hashedPassword = await bcrypt.hash(panitiappdb.password, 10);
    
    await prisma.user.upsert({
      where: { email: panitiappdb.email },
      update: {
        name: panitiappdb.name,
        password: hashedPassword,
        role: panitiappdb.role,
      },
      create: {
        name: panitiappdb.name,
        email: panitiappdb.email,
        password: hashedPassword,
        role: panitiappdb.role,
      },
    });
    
    console.log(`Membuat/memperbarui akun panitia PPDB: ${panitiappdb.email}`);
  }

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