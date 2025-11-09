// app/api/auth/sync/route.ts
import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/src/lib/prisma';
import { adminAuth } from '@/src/lib/firebaseAdmin';

export async function POST(request: NextRequest) {
  try {
    const token = request.headers.get('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return NextResponse.json({ error: 'No token provided' }, { status: 401 });
    }

    const decoded = await adminAuth.verifyIdToken(token);
    const body = await request.json();
    const { name } = body;

    const user = await prisma.user.upsert({
      where: { email: decoded.email! },
      update: { 
        name: name || decoded.name || 'User'
      },
      create: {
        email: decoded.email!,
        name: name || decoded.name || 'User',
        password: 'firebase_auth', // dummy password
        role: 'CALONSISWA'
      }
    });

    return NextResponse.json({ success: true, user });
  } catch (error) {
    console.error('Sync error:', error);
    return NextResponse.json({ 
      error: 'Failed to sync user',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}