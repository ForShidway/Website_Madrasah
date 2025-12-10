import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/src/lib/prisma';

// Simpan featured gurus di settings (temporary solution)
let featuredGuruIds: number[] = [];

export async function GET() {
  try {
    // Jika belum ada featured gurus, kembalikan 4 guru pertama
    if (featuredGuruIds.length === 0) {
      const firstFourGurus = await prisma.guru.findMany({
        take: 4,
        orderBy: {
          createdAt: 'desc'
        }
      });
      return NextResponse.json({
        success: true,
        data: firstFourGurus
      });
    }

    // Ambil guru berdasarkan featured IDs yang disimpan
    const featuredGurus = await prisma.guru.findMany({
      where: {
        id: {
          in: featuredGuruIds
        }
      }
    });

    return NextResponse.json({
      success: true,
      data: featuredGurus
    });
  } catch (error) {
    console.error('Error fetching featured gurus:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { guruIds } = body;

    // Validasi input
    if (!Array.isArray(guruIds) || guruIds.length > 5) {
      return NextResponse.json(
        { success: false, message: 'Maksimal 5 guru dapat dipilih' },
        { status: 400 }
      );
    }

    // Validasi semua ID ada di database
    const validGurus = await prisma.guru.findMany({
      where: {
        id: {
          in: guruIds
        }
      }
    });

    if (validGurus.length !== guruIds.length) {
      return NextResponse.json(
        { success: false, message: 'Beberapa guru tidak ditemukan' },
        { status: 404 }
      );
    }

    // Simpan featured guru IDs
    featuredGuruIds = guruIds;

    return NextResponse.json({
      success: true,
      message: 'Guru featured berhasil diupdate',
      data: validGurus
    });
  } catch (error) {
    console.error('Error updating featured gurus:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}
