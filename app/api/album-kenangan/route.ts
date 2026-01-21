// app/api/album-kenangan/route.ts
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/src/lib/authOptions';
import { prisma } from '@/src/lib/prisma';
import { Role } from '@prisma/client';
import { logActivity } from '@/src/lib/activityLogger';

// GET all album kenangan (Public)
export async function GET() {
  try {
    const albums = await prisma.albumKenangan.findMany({
      orderBy: [
        { tahunAngkatan: 'desc' },
        { createdAt: 'desc' }
      ],
      include: {
        author: {
          select: {
            name: true,
          },
        },
      },
    });
    return NextResponse.json(albums);
  } catch (error) {
    console.error('Error fetching album kenangan:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}

// POST a new album kenangan (Admin only)
export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== Role.ADMIN) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { judul, deskripsi, imageUrl, tahunAngkatan } = body;

    if (!judul || !imageUrl || !tahunAngkatan) {
      return NextResponse.json({ 
        message: 'Judul, imageUrl, and tahunAngkatan are required' 
      }, { status: 400 });
    }

    const newAlbum = await prisma.albumKenangan.create({
      data: {
        judul,
        deskripsi: deskripsi || null,
        imageUrl,
        tahunAngkatan,
        authorId: parseInt(session.user.id, 10),
      },
    });

    await logActivity({
      actorId: parseInt(session.user.id, 10),
      action: 'CREATE',
      targetId: newAlbum.id.toString(),
      targetType: 'ALBUM_KENANGAN',
      details: newAlbum.judul,
    });

    return NextResponse.json(newAlbum, { status: 201 });
  } catch (error) {
    console.error('Error creating album kenangan:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
