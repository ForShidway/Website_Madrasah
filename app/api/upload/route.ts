//src/app/api/upload/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const formData = await request.formData();
    const file = formData.get('file') as File;
    // Optional folder path, contoh: 'berita/gambar' atau 'berita/dokumen'
    const folder = (formData.get('folder') as string) || 'dokumen';

    if (!file) {
      return NextResponse.json(
        { success: false, message: 'No file uploaded' },
        { status: 400 }
      );
    }

    // Validasi tipe file
    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { success: false, message: 'Only PDF, JPG, and PNG files are allowed' },
        { status: 400 }
      );
    }

    // Validasi ukuran file berdasarkan tipe file
    const maxSizeForPdf = 5 * 1024 * 1024; // 5MB untuk PDF
    const maxSizeForImage = 2 * 1024 * 1024; // 2MB untuk gambar
    const isPdf = file.type === 'application/pdf';
    const maxSize = isPdf ? maxSizeForPdf : maxSizeForImage;

    if (file.size > maxSize) {
      const maxMb = isPdf ? 5 : 2;
      return NextResponse.json(
        { success: false, message: `File size must be less than ${maxMb}MB` },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Generate unique filename
    const timestamp = Date.now();
    const originalName = file.name.replace(/\s+/g, '_');
    const filename = `${timestamp}_${originalName}`;

    // Build upload directory based on requested folder (supports nested folders)
    const folderParts = folder.split('/').filter(Boolean);
    const uploadDir = join(process.cwd(), 'public', 'uploads', ...folderParts);
    await mkdir(uploadDir, { recursive: true });

    // Save file
    const filepath = join(uploadDir, filename);
    await writeFile(filepath, buffer);

    // Return URL relative to `public` (Next serves files under /)
    const url = `/uploads/${folderParts.join('/')}/${filename}`;

    return NextResponse.json({
      success: true,
      message: 'File uploaded successfully',
      url
    });
  } catch (error) {
    console.error('Error uploading file:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}