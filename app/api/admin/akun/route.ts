// app/api/admin/akun/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/src/lib/prisma';

export async function GET(req: NextRequest) {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        updatedAt: true,
        emailVerified: true,
        image: true,
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    // Transform data untuk frontend
    const transformedUsers = users.map(user => ({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.emailVerified ? 'active' : 'inactive',
      createdAt: user.createdAt.toISOString(),
      lastLogin: user.updatedAt.toISOString(),
    }));

    return NextResponse.json({ 
      success: true,
      users: transformedUsers 
    }, { status: 200 });

  } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json(
      { success: false, error: 'Gagal mengambil data users' },
      { status: 500 }
    );
  }
}