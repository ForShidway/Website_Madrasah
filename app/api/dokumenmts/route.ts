// app/api/dokumenmts/route.ts
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/src/lib/authOptions';
import { prisma } from '@/src/lib/prisma';
import { Role } from '@prisma/client';
import { logActivity } from '@/src/lib/activityLogger';

// GET all dokumen (Public)
export async function GET() {
  try {
    const dokumen = await prisma.dokumenMts.findMany({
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
    return NextResponse.json(dokumen);
  } catch (error: any) {
    console.error('Error fetching dokumen:', error);
    console.error('Error details:', error.message);
    return NextResponse.json({ 
      message: 'Internal Server Error', 
      error: error.message 
    }, { status: 500 });
  }
}

// POST a new dokumen (Admin only)
export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== Role.ADMIN) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { judul, fileUrl, fileName, fileType, fileSize } = body;

    if (!judul || !fileUrl || !fileName || !fileType || !fileSize) {
      return NextResponse.json({ 
        message: 'All fields are required' 
      }, { status: 400 });
    }

    // Ensure fileSize is a number (handle both number and string)
    const fileSizeNum = typeof fileSize === 'number' ? fileSize : parseInt(fileSize, 10);

    const newDokumen = await prisma.dokumenMts.create({
      data: {
        judul,
        fileUrl,
        fileName,
        fileType,
        fileSize: fileSizeNum,
        authorId: parseInt(session.user.id, 10),
      },
    });

    await logActivity({
      actorId: parseInt(session.user.id, 10),
      action: 'CREATE',
      targetId: newDokumen.id.toString(),
      targetType: 'DOKUMEN_MTS',
      details: newDokumen.judul,
    });

    return NextResponse.json(newDokumen, { status: 201 });
  } catch (error: any) {
    console.error('Error creating dokumen:', error);
    console.error('Error details:', error.message, error.stack);
    return NextResponse.json({ 
      message: 'Internal Server Error', 
      error: error.message 
    }, { status: 500 });
  }
}
