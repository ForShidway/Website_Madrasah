// app/api/dokumenmts/[id]/route.ts
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/src/lib/authOptions';
import { prisma } from '@/src/lib/prisma';
import { Role } from '@prisma/client';
import { logActivity } from '@/src/lib/activityLogger';
import fs from 'fs';
import path from 'path';

// GET single dokumen by ID
export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const dokumen = await prisma.dokumenMts.findUnique({
      where: { id: parseInt(params.id, 10) },
      include: {
        author: {
          select: {
            name: true,
          },
        },
      },
    });

    if (!dokumen) {
      return NextResponse.json({ message: 'Dokumen not found' }, { status: 404 });
    }

    return NextResponse.json(dokumen);
  } catch (error) {
    console.error('Error fetching dokumen:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}

// PATCH increment download count
export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const dokumenId = parseInt(params.id, 10);

    const updatedDokumen = await prisma.dokumenMts.update({
      where: { id: dokumenId },
      data: {
        downloadCount: {
          increment: 1,
        },
      },
    });

    return NextResponse.json(updatedDokumen);
  } catch (error) {
    console.error('Error updating download count:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}

// DELETE dokumen (Admin only)
export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== Role.ADMIN) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const dokumenId = parseInt(params.id, 10);

    const dokumen = await prisma.dokumenMts.findUnique({
      where: { id: dokumenId },
    });

    if (!dokumen) {
      return NextResponse.json({ message: 'Dokumen not found' }, { status: 404 });
    }

    // Delete file
    const filePath = path.join(process.cwd(), 'public', dokumen.fileUrl);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    await prisma.dokumenMts.delete({
      where: { id: dokumenId },
    });

    await logActivity({
      actorId: parseInt(session.user.id, 10),
      action: 'DELETE',
      targetId: dokumenId.toString(),
      targetType: 'DOKUMEN_MTS',
      details: dokumen.judul,
    });

    return NextResponse.json({ message: 'Dokumen deleted successfully' });
  } catch (error) {
    console.error('Error deleting dokumen:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
