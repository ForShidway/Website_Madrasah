// app/api/auth/register/route.ts
import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/src/lib/prisma';
import bcrypt from 'bcryptjs';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, password } = body;

    // Validasi input
    if (!name || !email || !password) {
      return NextResponse.json(
        { error: 'Semua field harus diisi!' },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Password minimal 6 karakter!' },
        { status: 400 }
      );
    }

    // Cek apakah email sudah terdaftar
    const existingUser = await prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      return NextResponse.json(
        { error: 'Email sudah terdaftar!' },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Buat user baru
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: 'CALONSISWA', // Default role
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
      }
    });

    console.log('✅ User registered:', user.email);

    return NextResponse.json(
      { 
        success: true, 
        message: 'Registrasi berhasil!',
        user 
      },
      { status: 201 }
    );

  } catch (error) {
    console.error('❌ Register error:', error);
    return NextResponse.json(
      { error: 'Gagal mendaftar. Silakan coba lagi.' },
      { status: 500 }
    );
  }
}