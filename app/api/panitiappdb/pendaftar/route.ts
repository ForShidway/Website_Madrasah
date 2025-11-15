//app/api/panitiappdb/pendaftar/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || session.user.role !== 'PANITIAPPDB') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const search = searchParams.get('search') || '';
    const status = searchParams.get('status') || '';

    const skip = (page - 1) * limit;

    // Build where clause
    const where: any = {};

    if (search) {
      where.OR = [
        { namaLengkap: { contains: search } },
        { noPendaftaran: { contains: search } }
      ];
    }

    if (status && status !== 'SEMUA') {
      where.status = status;
    }

    // Get total count
    const total = await prisma.pendaftar.count({ where });

    // Get paginated data
    const pendaftars = await prisma.pendaftar.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        noPendaftaran: true,
        namaLengkap: true,
        jenisKelamin: true,
        nisn: true,
        asalSekolah: true,
        nomorHpAktif: true,
        status: true,
        createdAt: true
      }
    });

    return NextResponse.json({
      success: true,
      data: pendaftars,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching pendaftars:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}