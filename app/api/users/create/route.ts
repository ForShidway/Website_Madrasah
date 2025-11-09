// app/api/users/create/route.ts
import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/src/lib/prisma';
import { adminAuth } from '@/src/lib/firebaseAdmin';

export async function POST(request: NextRequest) {
  console.log('===== CREATE USER API CALLED =====');
  
  try {
    const body = await request.json();
    console.log('Request body:', body);
    
    const { name, email, password, role } = body;

    // Validation
    if (!name || !email || !password || !role) {
      return NextResponse.json({ 
        error: 'Semua field harus diisi' 
      }, { status: 400 });
    }

    if (password.length < 6) {
      return NextResponse.json({ 
        error: 'Password minimal 6 karakter' 
      }, { status: 400 });
    }

    // Check if user already exists in database
    const existingUser = await prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      return NextResponse.json({ 
        error: 'Email sudah terdaftar' 
      }, { status: 400 });
    }

    console.log('Creating user in Firebase...');
    
    // Create user in Firebase Authentication using Admin SDK
    try {
      const firebaseUser = await adminAuth.createUser({
        email,
        password,
        displayName: name,
      });
      
      console.log('Firebase user created:', firebaseUser.uid);
    } catch (firebaseError: any) {
      console.error('Firebase create error:', firebaseError);
      
      if (firebaseError.code === 'auth/email-already-exists') {
        return NextResponse.json({ 
          error: 'Email sudah terdaftar di Firebase' 
        }, { status: 400 });
      }
      
      throw firebaseError;
    }

    console.log('Creating user in database...');
    
    // Create user in database
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: 'firebase_auth', // dummy password
        role: role as any,
      }
    });

    console.log('User created successfully:', user);

    return NextResponse.json({ 
      success: true, 
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      }
    });
    
  } catch (error: any) {
    console.error('===== CREATE USER ERROR =====');
    console.error('Error message:', error.message);
    
    return NextResponse.json({ 
      error: 'Gagal menambah user: ' + error.message
    }, { status: 500 });
  }
}