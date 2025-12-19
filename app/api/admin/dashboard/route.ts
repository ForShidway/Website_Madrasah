// app/api/admin/dashboard/route.ts
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/src/lib/authOptions';
import prisma from '@/src/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (!['ADMIN', 'PANITIAPPDB'].includes(session.user.role as string)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const [
      totalAkun,
      akunTerverifikasi,
      totalBerita,
      beritaHariIni,
      totalGuru,
      newActivitiesCount,
    ] = await Promise.all([
      prisma.user.count(),

      prisma.user.count({
        where: {
          emailVerified: { not: null }
        }
      }),

      prisma.berita.count(),

      prisma.berita.count({
        where: {
          createdAt: {
            gte: new Date(new Date().setHours(0, 0, 0, 0)),
          },
        },
      }),

      prisma.guru.count(),

      prisma.activityLog.count({
        where: {
          createdAt: {
            gte: new Date(new Date().setHours(0, 0, 0, 0)),
          },
        },
      }),
    ]);

    return NextResponse.json({
      success: true,
      data: {
        totalAkun,
        akunTerverifikasi,
        totalBerita,
        beritaBaru: beritaHariIni,
        totalGuru,
        newActivitiesCount,
        lastUpdated: new Date().toISOString(),
      },
    });

  } catch (error) {
    console.error('[Dashboard API] Error:', error);
    return NextResponse.json(
      { error: 'Gagal mengambil data' },
      { status: 500 }
    );
  }
}