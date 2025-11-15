//app/api/panitiappdb/pendaftar/[id]/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(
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

    // Check role - only PANITIAPPDB and ADMIN can access
    if (session.user.role !== 'PANITIAPPDB' && session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Forbidden - Only Panitia PPDB can view this data' },
        { status: 403 }
      );
    }

    // Parse ID
    const pendaftarId = parseInt(params.id);
    
    if (isNaN(pendaftarId)) {
      return NextResponse.json(
        { success: false, message: 'Invalid ID format' },
        { status: 400 }
      );
    }

    // Get pendaftar detail with user information
    const pendaftar = await prisma.pendaftar.findUnique({
      where: { id: pendaftarId },
      include: {
        user: {
          select: {
            name: true,
            email: true,
            createdAt: true
          }
        }
      }
    });

    if (!pendaftar) {
      return NextResponse.json(
        { success: false, message: 'Data pendaftar tidak ditemukan' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: pendaftar
    });

  } catch (error: any) {
    console.error('Error fetching pendaftar detail:', error);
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

// DELETE pendaftar (optional - untuk hapus data)
export async function DELETE(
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

    // Only ADMIN can delete
    if (session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Forbidden - Only Admin can delete data' },
        { status: 403 }
      );
    }

    const pendaftarId = parseInt(params.id);
    
    if (isNaN(pendaftarId)) {
      return NextResponse.json(
        { success: false, message: 'Invalid ID format' },
        { status: 400 }
      );
    }

    // Check if exists
    const existingPendaftar = await prisma.pendaftar.findUnique({
      where: { id: pendaftarId }
    });

    if (!existingPendaftar) {
      return NextResponse.json(
        { success: false, message: 'Data tidak ditemukan' },
        { status: 404 }
      );
    }

    // Delete pendaftar
    await prisma.pendaftar.delete({
      where: { id: pendaftarId }
    });

    console.log(`🗑️ Pendaftar deleted by ${session.user.email}: ID #${pendaftarId}`);

    return NextResponse.json({
      success: true,
      message: 'Data pendaftar berhasil dihapus'
    });

  } catch (error: any) {
    console.error('Error deleting pendaftar:', error);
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

// PATCH pendaftar (optional - untuk edit data)
export async function PATCH(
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

    const pendaftarId = parseInt(params.id);
    
    if (isNaN(pendaftarId)) {
      return NextResponse.json(
        { success: false, message: 'Invalid ID format' },
        { status: 400 }
      );
    }

    const body = await request.json();

    // Check if exists
    const existingPendaftar = await prisma.pendaftar.findUnique({
      where: { id: pendaftarId }
    });

    if (!existingPendaftar) {
      return NextResponse.json(
        { success: false, message: 'Data tidak ditemukan' },
        { status: 404 }
      );
    }

    // Update pendaftar
    const updatedPendaftar = await prisma.pendaftar.update({
      where: { id: pendaftarId },
      data: {
        ...body,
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

    console.log(`✏️ Pendaftar updated by ${session.user.email}: ID #${pendaftarId}`);

    return NextResponse.json({
      success: true,
      message: 'Data pendaftar berhasil diupdate',
      data: updatedPendaftar
    });

  } catch (error: any) {
    console.error('Error updating pendaftar:', error);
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