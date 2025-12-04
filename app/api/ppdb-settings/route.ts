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
        },
      });
      
      return NextResponse.json(
        { success: true, status: defaultSetting.status },
        { 
          headers: {
            'Cache-Control': 'no-store, max-age=0', // ✅ Prevent caching
          }
        }
      );
    }

    console.log('[API PPDB Settings]: Current status:', setting.status);
    
    return NextResponse.json(
      { success: true, status: setting.status },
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
    const { status } = body;

    if (status !== 'DIBUKA' && status !== 'DITUTUP') {
      return NextResponse.json(
        { success: false, message: 'Invalid status value' },
        { status: 400 }
      );
    }

    console.log('[API PPDB Settings]: Updating status to:', status);

    const updatedSetting = await prisma.pengaturanPpdb.upsert({
      where: { id: 1 },
      update: { status: status as StatusPpdb },
      create: { id: 1, status: status as StatusPpdb },
    });

    console.log('[API PPDB Settings]: Status updated successfully');

    await logActivity({
      actorId: parseInt(session.user.id),
      action: 'UPDATE_PPDB_SETTINGS',
      targetId: updatedSetting.id.toString(),
      targetType: 'Pengaturan PPDB',
      details: `Status PPDB diubah menjadi ${status}`,
    });

    // ✅ IMPORTANT: Clear cache setelah update
    // Jika pakai Redis, tambahkan: await redis.del('ppdb_status')

    return NextResponse.json({
      success: true,
      message: `Status PPDB berhasil diubah menjadi ${status}`,
      status: updatedSetting.status,
    });
  } catch (error) {
    console.error('[API PPDB Settings]: Error updating status:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}