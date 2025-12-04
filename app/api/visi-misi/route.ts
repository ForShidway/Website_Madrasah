// app/api/visi-misi/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import prisma from '@/src/lib/prisma';
import { logActivity } from '@/src/lib/activityLogger';

// GET - Ambil data visi misi
export async function GET() {
  try {
    // Ambil profil sekolah (selalu ada 1 record)
    let profilSekolah = await prisma.profilSekolah.findFirst();

    // Jika belum ada, buat record default
    if (!profilSekolah) {
      profilSekolah = await prisma.profilSekolah.create({
        data: {
          namaSekolah: 'MTS Puncak Alai',
          alamat: '',
          visi: '',
          misi: '',
        },
      });
    }

    return NextResponse.json({
      success: true,
      data: profilSekolah,
    });
  } catch (error) {
    console.error('Error fetching visi misi:', error);
    return NextResponse.json(
      { success: false, message: 'Gagal mengambil data visi misi' },
      { status: 500 }
    );
  }
}

// PUT - Update visi misi (Hanya Admin)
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

    const body = await request.json();
    const { visi, misi } = body;

    // Validasi input
    if (!visi || !misi) {
      return NextResponse.json(
        { success: false, message: 'Visi dan misi harus diisi' },
        { status: 400 }
      );
    }

    // Cari profil sekolah yang ada
    let profilSekolah = await prisma.profilSekolah.findFirst();

    if (!profilSekolah) {
      // Jika belum ada, buat baru
      profilSekolah = await prisma.profilSekolah.create({
        data: {
          namaSekolah: 'MTS Puncak Alai',
          alamat: '',
          visi,
          misi,
        },
      });
    } else {
      // Update yang sudah ada
      profilSekolah = await prisma.profilSekolah.update({
        where: { id: profilSekolah.id },
        data: {
          visi,
          misi,
        },
      });
    }

    await logActivity({
      actorId: user.id,
      action: 'UPDATE_VISI_MISI',
      targetId: profilSekolah.id.toString(),
      targetType: 'Visi Misi Sekolah',
      details: 'Visi dan Misi sekolah diupdate',
    });
    return NextResponse.json({
      success: true,
      message: 'Visi dan misi berhasil diperbarui',
      data: profilSekolah,
    });
  } catch (error) {
    console.error('Error updating visi misi:', error);
    return NextResponse.json(
      { success: false, message: 'Gagal memperbarui visi misi' },
      { status: 500 }
    );
  }
}