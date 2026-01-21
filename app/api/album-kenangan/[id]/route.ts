// app/api/album-kenangan/[id]/route.ts
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/src/lib/authOptions';
import { prisma } from '@/src/lib/prisma';
import { Role } from '@prisma/client';
import { logActivity } from '@/src/lib/activityLogger';
import fs from 'fs';
import path from 'path';

// GET single album kenangan by ID
export async function GET(
    req: Request,
    { params }: { params: { id: string } }
) {
    try {
        const album = await prisma.albumKenangan.findUnique({
            where: { id: parseInt(params.id, 10) },
            include: {
                author: {
                    select: {
                        name: true,
                    },
                },
            },
        });

        if (!album) {
            return NextResponse.json({ message: 'Album not found' }, { status: 404 });
        }

        return NextResponse.json(album);
    } catch (error) {
        console.error('Error fetching album:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}

// PUT update album kenangan (Admin only)
export async function PUT(
    req: Request,
    { params }: { params: { id: string } }
) {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== Role.ADMIN) {
        return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    try {
        const albumId = parseInt(params.id, 10);
        const body = await req.json();
        const { judul, deskripsi, imageUrl, tahunAngkatan } = body;

        // Get existing album
        const existingAlbum = await prisma.albumKenangan.findUnique({
            where: { id: albumId },
        });

        if (!existingAlbum) {
            return NextResponse.json({ message: 'Album not found' }, { status: 404 });
        }

        // If new image is uploaded, delete old image
        if (imageUrl && imageUrl !== existingAlbum.imageUrl) {
            const oldImagePath = path.join(process.cwd(), 'public', existingAlbum.imageUrl);
            if (fs.existsSync(oldImagePath)) {
                fs.unlinkSync(oldImagePath);
            }
        }

        const updatedAlbum = await prisma.albumKenangan.update({
            where: { id: albumId },
            data: {
                judul: judul || existingAlbum.judul,
                deskripsi: deskripsi !== undefined ? deskripsi : existingAlbum.deskripsi,
                imageUrl: imageUrl || existingAlbum.imageUrl,
                tahunAngkatan: tahunAngkatan || existingAlbum.tahunAngkatan,
            },
        });

        await logActivity({
            actorId: parseInt(session.user.id, 10),
            action: 'UPDATE',
            targetId: updatedAlbum.id.toString(),
            targetType: 'ALBUM_KENANGAN',
            details: updatedAlbum.judul,
        });

        return NextResponse.json(updatedAlbum);
    } catch (error) {
        console.error('Error updating album:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}

// DELETE album kenangan (Admin only)
export async function DELETE(
    req: Request,
    { params }: { params: { id: string } }
) {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== Role.ADMIN) {
        return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    try {
        const albumId = parseInt(params.id, 10);

        const album = await prisma.albumKenangan.findUnique({
            where: { id: albumId },
        });

        if (!album) {
            return NextResponse.json({ message: 'Album not found' }, { status: 404 });
        }

        // Delete image file
        const imagePath = path.join(process.cwd(), 'public', album.imageUrl);
        if (fs.existsSync(imagePath)) {
            fs.unlinkSync(imagePath);
        }

        await prisma.albumKenangan.delete({
            where: { id: albumId },
        });

        await logActivity({
            actorId: parseInt(session.user.id, 10),
            action: 'DELETE',
            targetId: albumId.toString(),
            targetType: 'ALBUM_KENANGAN',
            details: album.judul,
        });

        return NextResponse.json({ message: 'Album deleted successfully' });
    } catch (error) {
        console.error('Error deleting album:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
