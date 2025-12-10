import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/src/lib/authOptions';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    
    // Check authentication
    if (!session?.user) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized - Please login' },
        { status: 401 }
      );
    }

    // Check role
    if (session.user.role !== 'PANITIAPPDB' && session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Forbidden - Only Panitia PPDB can update status' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { status } = body;
    
    // HACK: The build system expects `params` to be a Promise, but at runtime it's likely a plain object.
    // We access it through the `context` object and cast to `any` to get the `id`.
    const id = (context.params as any).id;
    const pendaftarId = parseInt(id);

    if (isNaN(pendaftarId)) {
        return NextResponse.json({ success: false, message: 'ID Pendaftar tidak valid.' }, { status: 400 });
    }

    // Validate status
    if (!status || !['PENDING', 'DITERIMA', 'DITOLAK'].includes(status)) {
      return NextResponse.json(
        { success: false, message: 'Status tidak valid. Harus PENDING, DITERIMA, atau DITOLAK' },
        { status: 400 }
      );
    }

    // Check if pendaftar exists
    const existingPendaftar = await prisma.dataSiswa.findUnique({
      where: { id: pendaftarId }
    });

    if (!existingPendaftar) {
      return NextResponse.json(
        { success: false, message: 'Data pendaftar tidak ditemukan' },
        { status: 404 }
      );
    }

    // Update status
    const pendaftar = await prisma.dataSiswa.update({
      where: { id: pendaftarId },
      data: { 
        status,
        updatedAt: new Date()
      },
      include: {
        user: {
          select: {
            name: true,
            email: true
          }
        }
      }
    });

    // Log activity
    console.log(`✅ Status updated by ${session.user.email}: Pendaftar #${id} -> ${status}`);

    return NextResponse.json({
      success: true,
      message: `Status berhasil diubah menjadi ${status}`,
      data: pendaftar
    });

  } catch (error: any) {
    console.error('Error updating status:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Internal server error',
        error: error.message 
      },
      { status: 500 }
    );
  }
}