import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/src/lib/prisma';
import bcrypt from 'bcryptjs';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/src/lib/authOptions'; // Pastikan path ini benar
import { logActivity } from '@/src/lib/activityLogger';

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);

  if (!session || !session.user?.id) {
    return NextResponse.json(
      { success: false, error: 'Tidak terautentikasi' },
      { status: 401 }
    );
  }

  try {
    const actorId = parseInt(session.user.id);

    const body = await req.json();
    const { name, email, password, role } = body;

    // Validasi input
    if (!name || !email || !password || !role) {
      return NextResponse.json(
        { success: false, error: 'Semua field wajib diisi' },
        { status: 400 }
      );
    }

    // Validasi password minimal 6 karakter
    if (password.length < 6) {
      return NextResponse.json(
        { success: false, error: 'Password minimal 6 karakter' },
        { status: 400 }
      );
    }

    // Check if email already exists
    const existingUser = await prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      return NextResponse.json(
        { success: false, error: 'Email sudah terdaftar' },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role,
        emailVerified: new Date(), // Set as verified by default
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      }
    });

    // Log activity
    await logActivity({
      actorId: actorId,
      action: 'CREATE_USER',
      targetId: newUser.id.toString(),
      targetType: 'USER',
      details: `Akun baru dibuat untuk: ${newUser.name} (${newUser.email})`,
    });

    return NextResponse.json({
      success: true,
      message: 'User berhasil ditambahkan',
      user: newUser
    }, { status: 201 });

  } catch (error) {
    console.error('Error creating user:', error);
    return NextResponse.json(
      { success: false, error: 'Gagal menambahkan user' },
      { status: 500 }
    );
  }
}