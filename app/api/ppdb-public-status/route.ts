// app/api/ppdb-public-status/route.ts
import { NextResponse } from 'next/server';
import prisma from '@/src/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const settings = await prisma.pengaturanPpdb.findUnique({
      where: { id: 1 },
    });

    if (!settings) {
      // If no settings found, assume it's closed
      return NextResponse.json({ 
        status: 'DITUTUP', 
        tanggalMulai: null, 
        tanggalSelesai: null 
      });
    }

    const { status, tanggalMulai, tanggalSelesai } = settings;
    const now = new Date();
    let effectiveStatus = status;

    // The core logic for automatic closure
    if (status === 'DIBUKA') {
      const startDate = tanggalMulai ? new Date(tanggalMulai) : null;
      const endDate = tanggalSelesai ? new Date(tanggalSelesai) : null;

      // Set time to the beginning of the day for startDate
      if (startDate) {
        startDate.setHours(0, 0, 0, 0);
      }

      // Set time to the end of the day for endDate
      if (endDate) {
        endDate.setHours(23, 59, 59, 999);
      }
      
      if (startDate && endDate) {
        if (now < startDate || now > endDate) {
          effectiveStatus = 'DITUTUP';
        }
      } else if (startDate) {
        // If only start date is set, it's open from that date onwards
        if (now < startDate) {
          effectiveStatus = 'DITUTUP';
        }
      }
      // If no dates are set, and status is DIBUKA, we respect it as open.
    }

    return NextResponse.json({
      status: effectiveStatus,
      tanggalMulai: settings.tanggalMulai,
      tanggalSelesai: settings.tanggalSelesai,
    });

  } catch (error) {
    console.error('[API PPDB Public Status]: Error fetching status:', error);
    // On error, always return DITUTUP for safety
    return NextResponse.json(
      { status: 'DITUTUP', message: 'Internal server error' },
      { status: 500 }
    );
  }
}
