//src/app/api/panitiappdb/pendaftar/[id]/status/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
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

    // Validate status
    if (!status || !['PENDING', 'DITERIMA', 'DITOLAK'].includes(status)) {
      return NextResponse.json(
        { success: false, message: 'Status tidak valid. Harus PENDING, DITERIMA, atau DITOLAK' },
        { status: 400 }
      );
    }

    // Check if pendaftar exists
    const existingPendaftar = await prisma.pendaftar.findUnique({
      where: { id: parseInt(params.id) }
    });

    if (!existingPendaftar) {
      return NextResponse.json(
        { success: false, message: 'Data pendaftar tidak ditemukan' },
        { status: 404 }
      );
    }

    // Update status
    const pendaftar = await prisma.pendaftar.update({
      where: { id: parseInt(params.id) },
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
    console.log(`✅ Status updated by ${session.user.email}: Pendaftar #${params.id} -> ${status}`);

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

// GET status history (optional - untuk tracking perubahan status)
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    if (session.user.role !== 'PANITIAPPDB' && session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Forbidden' },
        { status: 403 }
      );
    }

    const pendaftar = await prisma.pendaftar.findUnique({
      where: { id: parseInt(params.id) },
      select: {
        id: true,
        noPendaftaran: true,
        namaLengkap: true,
        status: true,
        createdAt: true,
        updatedAt: true
      }
    });

    if (!pendaftar) {
      return NextResponse.json(
        { success: false, message: 'Data tidak ditemukan' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: pendaftar
    });

  } catch (error: any) {
    console.error('Error fetching status:', error);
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