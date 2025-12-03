import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import prisma from '@/src/lib/prisma';
import { logActivity } from '@/src/lib/activityLogger';

// GET - Ambil semua berita
export async function GET(request: NextRequest) {
    try {
        const beritas = await prisma.berita.findMany({
            orderBy: {
                tanggal: 'desc',
            },
            include: {
                author: { 
                    select: { name: true }
                }
            }
        });

        return NextResponse.json({
            success: true,
            data: beritas,
            total: beritas.length
        });
    } catch (error) {
        console.error('Error in GET /api/berita:', error);
        return NextResponse.json(
            { success: false, message: 'Gagal mengambil data berita', error: (error as Error).message },
            { status: 500 }
        );
    }
}

// POST - Tambah berita baru (Hanya Admin)
export async function POST(request: NextRequest) {
    const session = await getServerSession(authOptions);
    if (!session || !session.user?.id) {
        return NextResponse.json({ success: false, message: 'Tidak terautentikasi' }, { status: 401 });
    }

    try {
        const actorId = parseInt(session.user.id);
        const user = await prisma.user.findUnique({ where: { id: actorId } });

        if (!user || user.role !== 'ADMIN') {
            return NextResponse.json({ success: false, message: 'Hanya admin yang dapat menambah berita' }, { status: 403 });
        }

        const body = await request.json();
        if (!body.judul || !body.isiBerita) {
            return NextResponse.json({ success: false, message: 'Data input tidak lengkap.' }, { status: 400 });
        }

        const newBerita = await prisma.berita.create({
            data: {
                judul: body.judul,
                isiBerita: body.isiBerita,
                gambar: body.gambar || null,
                dokumenPdf: body.dokumenPdf || null,
                tanggal: new Date(),
                authorId: user.id, 
            },
        });

        // Log activity
        await logActivity({
            actorId: actorId,
            action: 'CREATE_BERITA',
            targetId: newBerita.id.toString(),
            targetType: 'BERITA',
            details: `Berita baru dibuat: "${newBerita.judul}"`,
        });

        return NextResponse.json({
            success: true,
            message: 'Berita berhasil ditambahkan',
            data: newBerita
        }, { status: 201 });
    } catch (error) {
        console.error('Error in POST /api/berita:', error);
        return NextResponse.json(
            { success: false, message: 'Gagal menambahkan berita', error: (error as Error).message },
            { status: 500 }
        );
    }
}

// DELETE - Hapus berita (Hanya Admin)
export async function DELETE(request: NextRequest) {
    const session = await getServerSession(authOptions);
    if (!session || !session.user?.id) {
        return NextResponse.json({ success: false, message: 'Tidak terautentikasi' }, { status: 401 });
    }

    try {
        const actorId = parseInt(session.user.id);
        const user = await prisma.user.findUnique({ where: { id: actorId } });

        if (!user || user.role !== 'ADMIN') {
            return NextResponse.json({ success: false, message: 'Hanya admin yang dapat menghapus berita' }, { status: 403 });
        }

        const { searchParams } = new URL(request.url);
        const id = parseInt(searchParams.get('id') || '0');

        if (!id || isNaN(id)) {
            return NextResponse.json({ success: false, message: 'ID berita tidak valid' }, { status: 400 });
        }

        const beritaToDelete = await prisma.berita.findUnique({ where: { id } });
        if (!beritaToDelete) {
            return NextResponse.json({ success: false, message: 'Berita tidak ditemukan' }, { status: 404 });
        }

        await prisma.berita.delete({
            where: { id: id },
        });

        // Log activity
        await logActivity({
            actorId: actorId,
            action: 'DELETE_BERITA',
            targetId: beritaToDelete.id.toString(),
            targetType: 'BERITA',
            details: `Berita dihapus: "${beritaToDelete.judul}"`,
        });

        return NextResponse.json({
            success: true,
            message: 'Berita berhasil dihapus'
        });
    } catch (error: any) {
        console.error('Error in DELETE /api/berita:', error);
        if (error.code === 'P2025') { 
             return NextResponse.json({ success: false, message: 'Berita tidak ditemukan' }, { status: 404 });
        }
        return NextResponse.json(
            { success: false, message: 'Gagal menghapus berita', error: (error as Error).message },
            { status: 500 }
        );
    }
}