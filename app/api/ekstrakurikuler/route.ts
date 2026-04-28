// app/api/ekstrakurikuler/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import prisma from '@/src/lib/prisma';

// GET: Mendapatkan semua ekstrakurikuler (public)
export async function GET() {
    try {
        const ekstrakurikuler = await prisma.ekstrakurikuler.findMany({
            orderBy: {
                nama: 'asc'
            }
        });

        return NextResponse.json({
            success: true,
            data: ekstrakurikuler
        });
    } catch (error) {
        console.error('Error fetching ekstrakurikuler:', error);
        return NextResponse.json(
            { success: false, message: 'Gagal mengambil data ekstrakurikuler' },
            { status: 500 }
        );
    }
}

// POST: Tambah ekstrakurikuler baru (admin only)
export async function POST(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions);

        if (!session || session.user?.role !== 'ADMIN') {
            return NextResponse.json(
                { success: false, message: 'Unauthorized' },
                { status: 403 }
            );
        }

        const { nama, logo } = await req.json();

        if (!nama || !logo) {
            return NextResponse.json(
                { success: false, message: 'Nama dan logo harus diisi' },
                { status: 400 }
            );
        }

        const newEkskul = await prisma.ekstrakurikuler.create({
            data: {
                nama,
                logo
            }
        });

        return NextResponse.json({
            success: true,
            message: 'Ekstrakurikuler berhasil ditambahkan',
            data: newEkskul
        });
    } catch (error) {
        console.error('Error creating ekstrakurikuler:', error);
        return NextResponse.json(
            { success: false, message: 'Gagal menambahkan ekstrakurikuler' },
            { status: 500 }
        );
    }
}
