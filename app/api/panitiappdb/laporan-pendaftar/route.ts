
import { NextResponse } from 'next/server';
import prisma from '@/src/lib/prisma';
import { StatusPendaftaran } from '@prisma/client';

export async function GET() {
  try {
    const pendaftar = await prisma.dataSiswa.findMany({
      where: {
        status: {
          in: [StatusPendaftaran.DITERIMA, StatusPendaftaran.DITOLAK],
        },
      },
      select: {
        noPendaftaran: true,
        namaLengkap: true,
        nisn: true,
        status: true,
      },
      orderBy: [
        {
          status: 'asc', // DITERIMA dulu baru DITOLAK
        },
        {
          namaLengkap: 'asc', // Kemudian urutkan berdasarkan nama
        },
      ],
    });

    return NextResponse.json(pendaftar);
  } catch (error) {
    console.error('Error fetching processed pendaftar:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
