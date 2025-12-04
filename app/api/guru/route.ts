// app/api/guru/route.ts

import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/src/lib/prisma';
import { writeFile } from 'fs/promises';
import path from 'path';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { logActivity } from '@/src/lib/activityLogger';

// GET - Ambil semua guru
export async function GET() {
  try {
    const gurus = await prisma.guru.findMany({
      orderBy: {
        namaLengkap: 'asc',
      },
    });

    return NextResponse.json({
      success: true,
      data: gurus,
    });
  } catch (error) {
    console.error('Error fetching gurus:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Gagal mengambil data guru',
      },
      { status: 500 }
    );
  }
}

// POST - Tambah guru baru
export async function POST(request: NextRequest) {
  try {
    // Gunakan formData karena frontend kirim FormData (bukan JSON)
    const formData = await request.formData();

    const session = await getServerSession(authOptions);

    if (!session || session.user?.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 403 }
      );
    }

    const namaLengkap = formData.get('namaLengkap') as string;
    const mataPelajaran = formData.get('mataPelajaran') as string;
    const fotoFile = formData.get('foto') as File | null;

    // Validasi wajib isi
    if (!namaLengkap?.trim() || !mataPelajaran?.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: 'Nama dan mata pelajaran harus diisi',
        },
        { status: 400 }
      );
    }

    let fotoUrl: string | null = null;

    // Proses upload foto jika ada
    if (fotoFile && fotoFile.size > 0) {
      // Validasi tipe file
      if (!fotoFile.type.startsWith('image/')) {
        return NextResponse.json(
          {
            success: false,
            message: 'File harus berupa gambar (JPG/PNG)',
          },
          { status: 400 }
        );
      }

      // Baca file
      const bytes = await fotoFile.arrayBuffer();
      const buffer = Buffer.from(bytes);

      // Buat nama file unik
      const filename = `${Date.now()}-${fotoFile.name.replace(/[^a-zA-Z0-9.]/g, '_')}`;
      const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'guru');
      const filepath = path.join(uploadDir, filename);

      // Pastikan folder ada
      await import('fs').then(fs => fs.promises.mkdir(uploadDir, { recursive: true }));
      await writeFile(filepath, buffer);

      fotoUrl = `/uploads/guru/${filename}`;
    }

    // Simpan ke database
    const guru = await prisma.guru.create({
      data: {
        namaLengkap: namaLengkap.trim(),
        mataPelajaran: mataPelajaran.trim(),
        foto: fotoUrl,
      },
    });

    await logActivity({
      actorId: parseInt(session.user.id),
      action: 'CREATE_GURU',
      targetId: guru.id.toString(),
      targetType: 'Guru',
      details: `Nama guru: ${namaLengkap}`,
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Guru berhasil ditambahkan',
        data: guru,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error creating guru:', error);
    return NextResponse.json(
      {
        success: false,
        message: error.message || 'Gagal menambahkan guru',
      },
      { status: 500 }
    );
  }
}