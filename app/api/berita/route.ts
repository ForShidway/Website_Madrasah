import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import prisma from '@/src/lib/prisma';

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
    try {
        // Verifikasi session NextAuth
        const session = await getServerSession(authOptions);
        
        if (!session || !session.user?.email) {
            return NextResponse.json(
                { success: false, message: 'Anda harus login untuk menambah berita' },
                { status: 401 }
            );
        }

        // Cari user di database
        const user = await prisma.user.findUnique({
            where: { email: session.user.email }
        });

        if (!user) {
            return NextResponse.json(
                { success: false, message: 'User tidak ditemukan' },
                { status: 404 }
            );
        }

        // Verifikasi role admin
        if (user.role !== 'ADMIN') {
            return NextResponse.json(
                { success: false, message: 'Hanya admin yang dapat menambah berita' },
                { status: 403 }
            );
        }

        const body = await request.json();

        // Validasi input
        if (!body.judul || !body.isiBerita) {
            return NextResponse.json(
                { success: false, message: 'Data input tidak lengkap.' },
                { status: 400 }
            );
        }

        // Simpan ke database menggunakan Prisma
        const newBerita = await prisma.berita.create({
            data: {
                judul: body.judul,
                isiBerita: body.isiBerita,
                gambar: body.gambar || null,
                dokumenPdf: body.dokumenPdf || null,
                tanggal: new Date(),
                // Gunakan ID Admin yang sudah diverifikasi dari session
                authorId: user.id, 
            },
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
    try {
        // Verifikasi session NextAuth
        const session = await getServerSession(authOptions);
        
        if (!session || !session.user?.email) {
            return NextResponse.json(
                { success: false, message: 'Anda harus login untuk menghapus berita' },
                { status: 401 }
            );
        }

        // Cari user di database
        const user = await prisma.user.findUnique({
            where: { email: session.user.email }
        });

        if (!user) {
            return NextResponse.json(
                { success: false, message: 'User tidak ditemukan' },
                { status: 404 }
            );
        }

        // Verifikasi role admin
        if (user.role !== 'ADMIN') {
            return NextResponse.json(
                { success: false, message: 'Hanya admin yang dapat menghapus berita' },
                { status: 403 }
            );
        }

        const { searchParams } = new URL(request.url);
        const id = parseInt(searchParams.get('id') || '0');

        if (!id || isNaN(id)) {
            return NextResponse.json(
                { success: false, message: 'ID berita tidak valid' },
                { status: 400 }
            );
        }

        await prisma.berita.delete({
            where: { id: id },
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