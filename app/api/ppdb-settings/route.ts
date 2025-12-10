// app/api/ppdb-settings/route.ts
import { NextResponse } from 'next/server';
import prisma from '@/src/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { StatusPpdb } from '@prisma/client';
import { logActivity } from '@/src/lib/activityLogger';

export const dynamic = 'force-dynamic';
export const revalidate = 0; // ✅ Disable caching untuk endpoint ini

// GET - Ambil status PPDB
export async function GET() {
  try {
    console.log('[API PPDB Settings]: Fetching status from database...');
    
    const setting = await prisma.pengaturanPpdb.findUnique({
      where: { id: 1 },
    });

    if (!setting) {
      console.log('[API PPDB Settings]: No setting found, creating default...');
      const defaultSetting = await prisma.pengaturanPpdb.create({
        data: {
          id: 1,
          status: 'DITUTUP',
          tanggalMulai: null,
          tanggalSelesai: null,
        },
      });
      
      return NextResponse.json(
        { 
          success: true, 
          status: defaultSetting.status,
          tanggalMulai: defaultSetting.tanggalMulai,
          tanggalSelesai: defaultSetting.tanggalSelesai,
        },
        { 
          headers: {
            'Cache-Control': 'no-store, max-age=0', // ✅ Prevent caching
          }
        }
      );
    }

    console.log('[API PPDB Settings]: Current status:', setting.status);
    
    return NextResponse.json(
      { 
        success: true, 
        status: setting.status,
        tanggalMulai: setting.tanggalMulai,
        tanggalSelesai: setting.tanggalSelesai,
      },
      { 
        headers: {
          'Cache-Control': 'public, max-age=30', // ✅ Cache 30 detik di client
        }
      }
    );
  } catch (error) {
    console.error('[API PPDB Settings]: Error fetching status:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error', status: 'DITUTUP' },
      { status: 500 }
    );
  }
}

// PUT - Update status PPDB
export async function PUT(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || session.user?.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { status, tanggalMulai, tanggalSelesai } = body;

    const dataToUpdate: any = {};

    if (status) {
      if (status !== 'DIBUKA' && status !== 'DITUTUP') {
        return NextResponse.json(
          { success: false, message: 'Invalid status value' },
          { status: 400 }
        );
      }
      dataToUpdate.status = status;
    }

    if (tanggalMulai !== undefined) {
      dataToUpdate.tanggalMulai = tanggalMulai ? new Date(tanggalMulai) : null;
    }

    if (tanggalSelesai !== undefined) {
      dataToUpdate.tanggalSelesai = tanggalSelesai ? new Date(tanggalSelesai) : null;
    }

    if (Object.keys(dataToUpdate).length === 0) {
      return NextResponse.json(
        { success: false, message: 'No update data provided' },
        { status: 400 }
      );
    }

    console.log('[API PPDB Settings]: Updating settings to:', dataToUpdate);

    const updatedSetting = await prisma.pengaturanPpdb.upsert({
      where: { id: 1 },
      update: dataToUpdate,
      create: { 
        id: 1, 
        status: status || 'DITUTUP',
        tanggalMulai: tanggalMulai ? new Date(tanggalMulai) : null,
        tanggalSelesai: tanggalSelesai ? new Date(tanggalSelesai) : null,
      },
    });

    console.log('[API PPDB Settings]: Settings updated successfully');

    await logActivity({
      actorId: parseInt(session.user.id),
      action: 'UPDATE_PPDB_SETTINGS',
      targetId: updatedSetting.id.toString(),
      targetType: 'Pengaturan PPDB',
      details: `Memperbarui pengaturan PPDB: ${JSON.stringify(dataToUpdate)}`,
    });

    return NextResponse.json({
      success: true,
      message: `Status PPDB berhasil diubah`,
      setting: updatedSetting,
    });
  } catch (error) {
    console.error('[API PPDB Settings]: Error updating status:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}