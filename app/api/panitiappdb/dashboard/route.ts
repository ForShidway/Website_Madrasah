// src/app/api/panitiappdb/dashboard/route.ts
import { NextResponse } from 'next/server';
import prisma from '@/src/lib/prisma';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    // 1. Ambil status PPDB
    const pengaturan = await prisma.pengaturanPpdb.findUnique({
      where: { id: 1 },
      select: { status: true }
    });

    const ppdbStatus = pengaturan?.status || 'DITUTUP';

    // 2. Hitung statistik dari tabel DataSiswa (ini nama model yang benar!)
    const totalPendaftar = await prisma.dataSiswa.count();
    const pending = await prisma.dataSiswa.count({ where: { status: 'PENDING' } });
    const diterima = await prisma.dataSiswa.count({ where: { status: 'DITERIMA' } });
    const ditolak = await prisma.dataSiswa.count({ where: { status: 'DITOLAK' } });

    // 3. Pendaftar baru hari ini
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const pendaftarBaru = await prisma.dataSiswa.count({
      where: {
        createdAt: { gte: today }
      }
    });

    return NextResponse.json({
      success: true,
      data: {
        ppdbStatus: ppdbStatus as 'DIBUKA' | 'DITUTUP',
        totalPendaftar,
        pending,
        diterima,
        ditolak,
        pendaftarBaru,
      }
    }, {
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      }
    });

  } catch (error) {
    console.error('[API Dashboard Panitia] Error:', error);
    return NextResponse.json({
      success: false,
      data: {
        ppdbStatus: 'DITUTUP',
        totalPendaftar: 0,
        pending: 0,
        diterima: 0,
        ditolak: 0,
        pendaftarBaru: 0,
      }
    }, { status: 500 });
  }
}