// app/api/admin/akun/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/src/lib/prisma';
import bcrypt from 'bcryptjs';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/src/lib/authOptions';
import { logActivity } from '@/src/lib/activityLogger';

// GET single user by ID
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await params;
    const userId = parseInt(resolvedParams.id);

    // Validasi ID
    if (isNaN(userId)) {
      return NextResponse.json(
        { success: false, error: 'ID user tidak valid' },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        updatedAt: true,
        emailVerified: true,
        image: true,
      }
    });

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'User tidak ditemukan' },
        { status: 404 }
      );
    }

    return NextResponse.json({ 
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt.toISOString(),
      }
    });

  } catch (error) {
    console.error('Error fetching user:', error);
    return NextResponse.json(
      { success: false, error: 'Gagal mengambil data user' },
      { status: 500 }
    );
  }
}

// PUT update user
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session || !session.user?.id) {
    return NextResponse.json({ success: false, error: 'Tidak terautentikasi' }, { status: 401 });
  }

  try {
    const actorId = parseInt(session.user.id);
    const resolvedParams = await params;
    const userId = parseInt(resolvedParams.id);

    if (isNaN(userId)) {
      return NextResponse.json({ success: false, error: 'ID user tidak valid' }, { status: 400 });
    }

    const body = await req.json();
    const { name, email, role, password } = body;

    if (!name || !email || !role) {
      return NextResponse.json({ success: false, error: 'Nama, email, dan role wajib diisi' }, { status: 400 });
    }

    const existingUser = await prisma.user.findUnique({
      where: { id: userId }
    });

    if (!existingUser) {
      return NextResponse.json({ success: false, error: 'User tidak ditemukan' }, { status: 404 });
    }

    // ... (validasi lainnya)

    const updateData: any = { name, email, role };
    if (password && password.trim() !== '') {
      updateData.password = await bcrypt.hash(password, 10);
    }

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: updateData,
    });

    // Log activity
    await logActivity({
      actorId: actorId,
      action: 'UPDATE_USER',
      targetId: updatedUser.id.toString(),
      targetType: 'USER',
      details: `Memperbarui akun ${updatedUser.name} (${updatedUser.email})`,
    });

    return NextResponse.json({
      success: true,
      message: 'User berhasil diupdate',
      user: updatedUser
    });

  } catch (error) {
    console.error('Error updating user:', error);
    return NextResponse.json({ success: false, error: 'Gagal mengupdate user' }, { status: 500 });
  }
}

// DELETE user
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session || !session.user?.id) {
    return NextResponse.json({ success: false, error: 'Tidak terautentikasi' }, { status: 401 });
  }

  try {
    const actorId = parseInt(session.user.id);
    const resolvedParams = await params;
    const userId = parseInt(resolvedParams.id);

    if (isNaN(userId)) {
      return NextResponse.json({ success: false, error: 'ID user tidak valid' }, { status: 400 });
    }

    const userToDelete = await prisma.user.findUnique({
      where: { id: userId }
    });

    if (!userToDelete) {
      return NextResponse.json({ success: false, error: 'User tidak ditemukan' }, { status: 404 });
    }

    await prisma.user.delete({
      where: { id: userId }
    });

    // Log activity
    await logActivity({
      actorId: actorId,
      action: 'DELETE_USER',
      targetId: userToDelete.id.toString(),
      targetType: 'USER',
      details: `Menghapus akun ${userToDelete.name} (${userToDelete.email})`,
    });

    return NextResponse.json({
      success: true,
      message: 'User berhasil dihapus'
    });

  } catch (error) {
    console.error('Error deleting user:', error);
    return NextResponse.json({ success: false, error: 'Gagal menghapus user' }, { status: 500 });
  }
}