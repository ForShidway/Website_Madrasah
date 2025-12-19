import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/src/lib/prisma';
import { writeFile } from 'fs/promises';
import path from 'path';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { logActivity } from '@/src/lib/activityLogger';

// GET - Ambil guru by ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> } // Tambahkan Promise<>
) {
  try {
    // Await params terlebih dahulu
    const resolvedParams = await params;
    
    const guru = await prisma.guru.findUnique({
      where: {
        id: parseInt(resolvedParams.id),
      },
    });

    if (!guru) {
      return NextResponse.json(
        {
          success: false,
          message: 'Guru tidak ditemukan',
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: guru,
    });
  } catch (error) {
    console.error('Error fetching guru:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Gagal mengambil data guru',
      },
      { status: 500 }
    );
  }
}

// PUT - Update guru
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> } // Tambahkan Promise<>
) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || session.user?.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 403 }
      );
    }

    // Await params terlebih dahulu
    const resolvedParams = await params;
    
    const formData = await request.formData();

    const namaLengkap = formData.get('namaLengkap') as string;
    const mataPelajaran = formData.get('mataPelajaran') as string;
    const fotoFile = formData.get('foto') as File | null;

    // Validasi
    if (!namaLengkap || !mataPelajaran) {
      return NextResponse.json(
        {
          success: false,
          message: 'Nama dan mata pelajaran harus diisi',
        },
        { status: 400 }
      );
    }

    let fotoUrl: string | undefined = undefined;

    // Jika ada foto baru, upload
    if (fotoFile && fotoFile.size > 0) {
      if (!fotoFile.type.startsWith('image/')) {
        return NextResponse.json(
          {
            success: false,
            message: 'File harus berupa gambar',
          },
          { status: 400 }
        );
      }

      const bytes = await fotoFile.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const filename = `${Date.now()}-${fotoFile.name.replace(/[^a-zA-Z0-9.]/g, '_')}`;
      const filepath = path.join(process.cwd(), 'public', 'uploads', 'guru', filename);
      await writeFile(filepath, buffer);

      fotoUrl = `/uploads/guru/${filename}`;
    }

    // Data yang akan diupdate
    const updateData: any = {
      namaLengkap,
      mataPelajaran,
    };

    // Hanya update foto jika ada file baru
    if (fotoUrl) {
      updateData.foto = fotoUrl;
    }

    const guru = await prisma.guru.update({
      where: {
        id: parseInt(resolvedParams.id),
      },
      data: updateData,
    });

    await logActivity({
      actorId: parseInt(session.user.id),
      action: 'UPDATE',
      targetId: guru.id.toString(),
      targetType: 'GURU',
      details: guru.namaLengkap,
    });

    return NextResponse.json({
      success: true,
      message: 'Guru berhasil diupdate',
      data: guru,
    });
  } catch (error: any) {
    console.error('Error updating guru:', error);
    return NextResponse.json(
      {
        success: false,
        message: error.message || 'Gagal mengupdate guru',
      },
      { status: 500 }
    );
  }
}

// DELETE - Hapus guru
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> } // Tambahkan Promise<>
) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || session.user?.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 403 }
      );
    }
    // Await params terlebih dahulu
    const resolvedParams = await params;
    
    // Optional: Hapus foto dari folder jika ada
    const guru = await prisma.guru.findUnique({
      where: { id: parseInt(resolvedParams.id) },
      select: { foto: true, namaLengkap: true },
    });

    if (!guru) {
      // If guru not found, no need to proceed
      return NextResponse.json(
        { success: false, message: 'Guru tidak ditemukan' },
        { status: 404 }
      );
    }

    // Hapus foto jika ada
    if (guru.foto) {
      const filepath = path.join(process.cwd(), 'public', guru.foto);
      try {
        await import('fs').then(fs => fs.promises.unlink(filepath));
      } catch (err) {
        console.warn('Gagal hapus foto lama:', err);
      }
    }

    await prisma.guru.delete({
      where: {
        id: parseInt(resolvedParams.id),
      },
    });

    await logActivity({
      actorId: parseInt(session.user.id),
      action: 'DELETE',
      targetId: resolvedParams.id,
      targetType: 'GURU',
      details: guru.namaLengkap,
    });

    return NextResponse.json({
      success: true,
      message: 'Guru berhasil dihapus',
    });
  } catch (error) {
    console.error('Error deleting guru:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Gagal menghapus guru',
      },
      { status: 500 }
    );
  }
}