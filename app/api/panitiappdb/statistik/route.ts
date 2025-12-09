//app/api/panitiappdb/statistik/route.ts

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

    // Total pendaftar
    const totalPendaftar = await prisma.dataSiswa.count();

    // Pending
    const pending = await prisma.dataSiswa.count({
      where: { status: 'PENDING' }
    });

    // Diterima
    const diterima = await prisma.dataSiswa.count({
      where: { status: 'DITERIMA' }
    });

    // Ditolak
    const ditolak = await prisma.dataSiswa.count({
      where: { status: 'DITOLAK' }
    });

    // Pendaftar baru (7 hari terakhir)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const pendaftarBaru = await prisma.dataSiswa.count({
      where: {
        createdAt: {
          gte: sevenDaysAgo
        }
      }
    });

    return NextResponse.json({
      success: true,
      data: {
        totalPendaftar,
        pending,
        diterima,
        ditolak,
        pendaftarBaru
      }
    });
  } catch (error) {
    console.error('Error fetching statistik:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}