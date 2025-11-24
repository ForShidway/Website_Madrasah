// app/api/panitiappdb/dokumen/[...filename]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { readFile } from 'fs/promises'; // <-- BENAR
import { existsSync } from 'fs'; // <-- BENAR
import { join } from 'path';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ filename: string[] }> }
) {
  try {
    // 1. Unwrap params
    const { filename } = await params;
    
    // 2. Gabungkan path
    let filePath = join(...filename);
    
    console.log(`📁 Path asli dari database: "${filePath}"`);
    
    // 3. NORMALISASI PATH (PENTING!)
    // Ganti semua backslash dengan forward slash untuk kompatibilitas OS
    filePath = filePath.replace(/\\/g, '/');
    
    // Pastikan dimulai dengan 'uploads/' dan tidak ada duplikasi
    if (!filePath.startsWith('uploads/')) {
      filePath = `uploads/${filePath}`;
    }
    if (filePath.startsWith('uploads/uploads/')) {
      filePath = filePath.substring(9); // Hapus 'uploads/' pertama
    }
    
    console.log(`📁 Path setelah normalisasi: "${filePath}"`);

    // 4. Validasi keamanan (sudah pasti benar)
    if (!filePath.startsWith('uploads/')) {
      console.error('❌ Akses ditolak: Path tidak aman setelah normalisasi', filePath);
      return NextResponse.json(
        { success: false, message: 'Akses ditolak - Path tidak valid' },
        { status: 403 }
      );
    }

    // 5. Buat path lengkap
    const fullPath = join(process.cwd(), 'public', filePath);
    
    // 6. Cek keberadaan file
    if (!existsSync(fullPath)) {
      console.error('❌ File tidak ditemukan di:', fullPath);
      return NextResponse.json(
        { success: false, message: 'File tidak ditemukan di server' },
        { status: 404 }
      );
    }
    
    // 7. Baca file
    const fileBuffer = await readFile(fullPath);
    console.log(`✅ File berhasil dibaca. Ukuran: ${fileBuffer.length} bytes`);

    // 8. Tentukan tipe MIME
    const ext = filePath.split('.').pop()?.toLowerCase();
    let contentType = 'application/octet-stream';

    switch (ext) {
      case 'pdf':
        contentType = 'application/pdf';
        break;
      case 'jpg':
      case 'jpeg':
        contentType = 'image/jpeg';
        break;
      case 'png':
        contentType = 'image/png';
        break;
    }

    const originalFileName = filePath.split('/').pop() || 'dokumen';

    // 9. Kirim response
    const response = new NextResponse(fileBuffer);
    response.headers.set('Content-Type', contentType);
    response.headers.set('Content-Length', fileBuffer.length.toString());
    response.headers.set('Content-Disposition', `attachment; filename="${encodeURIComponent(originalFileName)}"`);
    response.headers.set('Cache-Control', 'no-cache, no-store, must-revalidate');
    response.headers.set('Pragma', 'no-cache');
    response.headers.set('Expires', '0');

    return response;

  } catch (error: any) {
    console.error('❌ Error pada API download:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Gagal mengambil file',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      },
      { status: 500 }
    );
  }
}