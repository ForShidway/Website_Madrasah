// app/api/tentang-sekolah/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import prisma from '@/src/lib/prisma';
import fs from 'fs/promises';
import path from 'path';
import { logActivity } from '@/src/lib/activityLogger';

// Fungsi helper untuk handle upload gambar (simpan di public/images, ganti dengan Cloudinary jika perlu)
async function uploadImage(file: File): Promise<string> {
  const uploadDir = path.join(process.cwd(), 'public/images');
  await fs.mkdir(uploadDir, { recursive: true });
  const fileName = `${Date.now()}-${file.name}`;
  const filePath = path.join(uploadDir, fileName);
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  await fs.writeFile(filePath, buffer);
  return `/images/${fileName}`; // URL relatif
}

// GET - Ambil data tentang sekolah
export async function GET() {
  try {
    let profilSekolah = await prisma.profilSekolah.findFirst();
    if (!profilSekolah) {
      profilSekolah = await prisma.profilSekolah.create({
        data: {
          namaSekolah: 'MTS Puncak Alai',
          alamat: '',
          sejarah: '',
          fotoSekolah: '',
        },
      });
    }
    return NextResponse.json({
      success: true,
      data: profilSekolah,
    });
  } catch (error) {
    console.error('Error fetching tentang sekolah:', error);
    return NextResponse.json(
      { success: false, message: 'Gagal mengambil data tentang sekolah' },
      { status: 500 }
    );
  }
}

// PUT - Update tentang sekolah (Hanya Admin)
export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user?.email) {
      return NextResponse.json(
        { success: false, message: 'Tidak terautentikasi' },
        { status: 401 }
      );
    }
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });
    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Akses Ditolak: Hanya Admin.' },
        { status: 403 }
      );
    }
    const formData = await request.formData();
    const sejarah = formData.get('sejarah') as string;
    const foto = formData.get('foto') as File | null;

    const MAX_SEJARAH_LENGTH = 2000;
    if (sejarah && sejarah.length > MAX_SEJARAH_LENGTH) {
      return NextResponse.json(
        {
          success: false,
          message: `Cerita sekolah tidak boleh lebih dari ${MAX_SEJARAH_LENGTH} karakter.`,
        },
        { status: 400 }
      );
    }

    // Validasi input
    if (!sejarah) {
      return NextResponse.json(
        { success: false, message: 'Cerita sekolah harus diisi' },
        { status: 400 }
      );
    }

    let fotoSekolahUrl = '';
    if (foto) {
      fotoSekolahUrl = await uploadImage(foto);
    }

    let profilSekolah = await prisma.profilSekolah.findFirst();
    if (!profilSekolah) {
      profilSekolah = await prisma.profilSekolah.create({
        data: {
          namaSekolah: 'MTS Puncak Alai',
          alamat: '',
          sejarah,
          fotoSekolah: fotoSekolahUrl,
        },
      });
    } else {
      const updateData: any = { sejarah };
      if (fotoSekolahUrl) {
        updateData.fotoSekolah = fotoSekolahUrl;
      }
      profilSekolah = await prisma.profilSekolah.update({
        where: { id: profilSekolah.id },
        data: updateData,
      });
    }

    await logActivity({
      actorId: user.id,
      action: 'UPDATE_TENTANG_SEKOLAH',
      targetId: profilSekolah.id.toString(),
      targetType: 'Profil Sekolah',
      details: 'Profil sekolah diupdate',
    });
    return NextResponse.json({
      success: true,
      message: 'Data tentang sekolah berhasil diperbarui',
      data: profilSekolah,
    });
  } catch (error) {
    console.error('Error updating tentang sekolah:', error);
    return NextResponse.json(
      { success: false, message: 'Gagal memperbarui data tentang sekolah' },
      { status: 500 }
    );
  }
}