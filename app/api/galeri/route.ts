//src/app/api/galeri/route.ts
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/src/lib/authOptions';
import { prisma } from '@/src/lib/prisma';
import { Role } from '@prisma/client';
import { logActivity } from '@/src/lib/activityLogger';

// GET all gallery items (Public)
export async function GET() {
  try {
    const galleryItems = await prisma.galeri.findMany({
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        author: {
          select: {
            name: true,
          },
        },
      },
    });
    return NextResponse.json(galleryItems);
  } catch (error) {
    console.error('Error fetching gallery items:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}

// POST a new gallery item (Admin only)
export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== Role.ADMIN) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { judul, imageUrl } = body;

    if (!judul || !imageUrl) {
      return NextResponse.json({ message: 'Judul and imageUrl are required' }, { status: 400 });
    }

    const newGalleryItem = await prisma.galeri.create({
      data: {
        judul,
        imageUrl,
        authorId: parseInt(session.user.id, 10),
      },
    });

    await logActivity({
      actorId: parseInt(session.user.id, 10),
      action: 'CREATE',
      targetId: newGalleryItem.id.toString(),
      targetType: 'GALERI',
      details: newGalleryItem.judul,
    });

    return NextResponse.json(newGalleryItem, { status: 201 });
  } catch (error) {
    console.error('Error creating gallery item:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
