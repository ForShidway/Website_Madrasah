// app/api/ekstrakurikuler/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import prisma from '@/src/lib/prisma';

// GET: Mendapatkan detail ekstrakurikuler by ID (public)
export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const resolvedParams = await params;
        const id = parseInt(resolvedParams.id);

        if (isNaN(id)) {
            return NextResponse.json(
                { success: false, message: 'ID tidak valid' },
                { status: 400 }
            );
        }

        const ekskul = await prisma.ekstrakurikuler.findUnique({
            where: { id }
        });

        if (!ekskul) {
            return NextResponse.json(
                { success: false, message: 'Ekstrakurikuler tidak ditemukan' },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            data: ekskul
        });
    } catch (error) {
        console.error('Error fetching ekstrakurikuler:', error);
        return NextResponse.json(
            { success: false, message: 'Gagal mengambil data ekstrakurikuler' },
            { status: 500 }
        );
    }
}

// PUT: Update ekstrakurikuler (admin only)
export async function PUT(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const session = await getServerSession(authOptions);

        if (!session || session.user?.role !== 'ADMIN') {
            return NextResponse.json(
                { success: false, message: 'Unauthorized' },
                { status: 403 }
            );
        }

        const resolvedParams = await params;
        const id = parseInt(resolvedParams.id);

        if (isNaN(id)) {
            return NextResponse.json(
                { success: false, message: 'ID tidak valid' },
                { status: 400 }
            );
        }

        const { nama, logo } = await req.json();

        if (!nama || !logo) {
            return NextResponse.json(
                { success: false, message: 'Nama dan logo harus diisi' },
                { status: 400 }
            );
        }

        const updatedEkskul = await prisma.ekstrakurikuler.update({
            where: { id },
            data: { nama, logo }
        });

        return NextResponse.json({
            success: true,
            message: 'Ekstrakurikuler berhasil diupdate',
            data: updatedEkskul
        });
    } catch (error: any) {
        if (error.code === 'P2025') {
            return NextResponse.json(
                { success: false, message: 'Ekstrakurikuler tidak ditemukan' },
                { status: 404 }
            );
        }
        console.error('Error updating ekstrakurikuler:', error);
        return NextResponse.json(
            { success: false, message: 'Gagal mengupdate ekstrakurikuler' },
            { status: 500 }
        );
    }
}

// DELETE: Hapus ekstrakurikuler (admin only)
export async function DELETE(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const session = await getServerSession(authOptions);

        if (!session || session.user?.role !== 'ADMIN') {
            return NextResponse.json(
                { success: false, message: 'Unauthorized' },
                { status: 403 }
            );
        }

        const resolvedParams = await params;
        const id = parseInt(resolvedParams.id);

        if (isNaN(id)) {
            return NextResponse.json(
                { success: false, message: 'ID tidak valid' },
                { status: 400 }
            );
        }

        await prisma.ekstrakurikuler.delete({
            where: { id }
        });

        return NextResponse.json({
            success: true,
            message: 'Ekstrakurikuler berhasil dihapus'
        });
    } catch (error: any) {
        if (error.code === 'P2025') {
            return NextResponse.json(
                { success: false, message: 'Ekstrakurikuler tidak ditemukan' },
                { status: 404 }
            );
        }
        console.error('Error deleting ekstrakurikuler:', error);
        return NextResponse.json(
            { success: false, message: 'Gagal menghapus ekstrakurikuler' },
            { status: 500 }
        );
    }
}
