// app/api/ppdb-settings/clear-cache/route.ts
// ⚠️ OPTIONAL: Untuk force clear cache (hanya untuk development)

import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';

export async function POST() {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || session.user?.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 403 }
      );
    }

    // Trigger revalidation dengan memanggil endpoint
    const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';
    await fetch(`${baseUrl}/api/ppdb-settings`, {
      method: 'GET',
      cache: 'no-store'
    });

    return NextResponse.json({
      success: true,
      message: 'Cache cleared successfully',
    });
  } catch (error) {
    console.error('Error clearing cache:', error);
    return NextResponse.json(
      { success: false, message: 'Error clearing cache' },
      { status: 500 }
    );
  }
}