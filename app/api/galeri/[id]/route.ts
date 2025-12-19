//src/app/api/galeri/[id]/route.ts
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/src/lib/authOptions';
import { prisma } from '@/src/lib/prisma';
import { Role } from '@prisma/client';
import { logActivity } from '@/src/lib/activityLogger';
import fs from 'fs/promises';
import path from 'path';

interface Params {
  params: Promise<{ id: string }>; // Changed to Promise for Next.js 15+
}

// GET a single gallery item (Public)
export async function GET(req: Request, { params }: Params) {
  try {
    const resolvedParams = await params; // Await params
    
    if (!resolvedParams || typeof resolvedParams.id !== 'string') {
      return NextResponse.json({ message: 'ID parameter is missing or invalid' }, { status: 400 });
    }
    
    const id = parseInt(resolvedParams.id, 10);
    if (isNaN(id)) {
      return NextResponse.json({ message: 'Invalid ID format' }, { status: 400 });
    }
    
    const item = await prisma.galeri.findUnique({
      where: { id },
      include: {
        author: {
          select: {
            name: true,
          },
        },
      },
    });

    if (!item) {
      return NextResponse.json({ message: 'Item not found' }, { status: 404 });
    }

    return NextResponse.json(item);
  } catch (error) {
    console.error('Error fetching gallery item:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}

// UPDATE a gallery item (Admin only)
export async function PUT(req: Request, { params }: Params) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== Role.ADMIN) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const resolvedParams = await params; // Await params
    
    if (!resolvedParams || typeof resolvedParams.id !== 'string') {
      return NextResponse.json({ message: 'ID parameter is missing or invalid' }, { status: 400 });
    }
    
    const id = parseInt(resolvedParams.id, 10);
    if (isNaN(id)) {
      return NextResponse.json({ message: 'Invalid ID format' }, { status: 400 });
    }
    
    const body = await req.json();
    const { judul } = body;

    if (!judul) {
      return NextResponse.json({ message: 'Judul is required' }, { status: 400 });
    }

    const updatedItem = await prisma.galeri.update({
      where: { id },
      data: { judul },
    });

    await logActivity({
      actorId: parseInt(session.user.id),
      action: 'UPDATE',
      targetId: updatedItem.id.toString(),
      targetType: 'GALERI',
      details: updatedItem.judul,
    });

    return NextResponse.json(updatedItem);
  } catch (error) {
    console.error('Error updating gallery item:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}

// DELETE a gallery item (Admin only)
export async function DELETE(req: Request, { params }: Params) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== Role.ADMIN) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const resolvedParams = await params; // Await params
    
    if (!resolvedParams || typeof resolvedParams.id !== 'string') {
      return NextResponse.json({ message: 'ID parameter is missing or invalid' }, { status: 400 });
    }
    
    const id = parseInt(resolvedParams.id, 10);
    if (isNaN(id)) {
      return NextResponse.json({ message: 'Invalid ID format' }, { status: 400 });
    }

    // Find the item to get the image URL before deleting from DB
    const itemToDelete = await prisma.galeri.findUnique({
      where: { id },
    });

    if (!itemToDelete) {
      return NextResponse.json({ message: 'Item not found' }, { status: 404 });
    }

    // Delete from database
    await prisma.galeri.delete({
      where: { id },
    });

    await logActivity({
      actorId: parseInt(session.user.id),
      action: 'DELETE',
      targetId: itemToDelete.id.toString(),
      targetType: 'GALERI',
      details: itemToDelete.judul,
    });

    // Delete the associated image file from the server
    if (itemToDelete.imageUrl) {
      const imagePath = path.join(process.cwd(), 'public', itemToDelete.imageUrl);
      try {
        await fs.unlink(imagePath);
      } catch (fileError) {
        console.warn(`Could not delete image file ${imagePath}:`, fileError);
        // Don't block the request if file deletion fails, but log it.
      }
    }

    return NextResponse.json({ message: 'Item deleted successfully' }, { status: 200 });
  } catch (error) {
    console.error('Error deleting gallery item:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}