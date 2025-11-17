//app/api/panitiappdb/pendaftar/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    // Check authentication
    if (!session?.user) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized - Please login' },
        { status: 401 }
      );
    }
    
    // Check role - allow PANITIAPPDB and ADMIN
    if (session.user.role !== 'PANITIAPPDB' && session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Forbidden - Only Panitia PPDB or Admin can access' },
        { status: 403 }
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
        { noPendaftaran: { contains: search } },
        { nisn: { contains: search } }
      ];
    }

    if (status && status !== 'SEMUA') {
      where.status = status;
    }

    // Get total count from DataSiswa
    const total = await prisma.dataSiswa.count({ where });

    // Get paginated data from DataSiswa
    const dataSiswa = await prisma.dataSiswa.findMany({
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
        createdAt: true,
        user: {
          select: {
            name: true,
            email: true
          }
        }
      }
    });

    console.log(`📋 Fetched ${dataSiswa.length} pendaftars for ${session.user.email}`);

    return NextResponse.json({
      success: true,
      data: dataSiswa,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error: any) {
    console.error('Error fetching pendaftars:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Internal server error',
        error: error.message 
      },
      { status: 500 }
    );
  }
}