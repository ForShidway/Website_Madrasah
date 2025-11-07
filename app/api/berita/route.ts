import { NextRequest, NextResponse } from 'next/server';

// Simulasi database - Array kosong untuk memulai tanpa data dummy
// PENTING: Ini harus diganti dengan database real (MySQL/PostgreSQL/MongoDB)
let beritas: Array<{
  id: number;
  judul: string;
  isiBerita: string;
  gambar: string;
  dokumenPdf: string;
  tanggal: string;
}> = [];

// GET - Ambil semua berita
export async function GET(request: NextRequest) {
  try {
    // Urutkan berdasarkan tanggal terbaru
    const sortedBeritas = [...beritas].sort((a, b) => 
      new Date(b.tanggal).getTime() - new Date(a.tanggal).getTime()
    );

    return NextResponse.json({
      success: true,
      data: sortedBeritas,
      total: sortedBeritas.length
    });
  } catch (error) {
    console.error('Error in GET /api/berita:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Gagal mengambil data berita',
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

// POST - Tambah berita baru
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validasi input
    if (!body.judul || !body.isiBerita) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'Judul dan isi berita harus diisi' 
        },
        { status: 400 }
      );
    }

    // Generate ID baru
    const newId = beritas.length > 0 ? Math.max(...beritas.map(b => b.id)) + 1 : 1;

    const newBerita = {
      id: newId,
      judul: body.judul,
      isiBerita: body.isiBerita,
      gambar: body.gambar || '',
      dokumenPdf: body.dokumenPdf || '',
      tanggal: new Date().toISOString()
    };

    // Tambahkan berita baru ke awal array
    beritas.unshift(newBerita);

    return NextResponse.json({
      success: true,
      message: 'Berita berhasil ditambahkan',
      data: newBerita
    }, { status: 201 });
  } catch (error) {
    console.error('Error in POST /api/berita:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Gagal menambahkan berita',
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

// DELETE - Hapus berita
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = parseInt(searchParams.get('id') || '0');

    if (!id || isNaN(id)) {
      return NextResponse.json(
        { success: false, message: 'ID berita tidak valid' },
        { status: 400 }
      );
    }

    const beritaExists = beritas.find(b => b.id === id);
    
    if (!beritaExists) {
      return NextResponse.json(
        { success: false, message: 'Berita tidak ditemukan' },
        { status: 404 }
      );
    }

    // Hapus berita dari array
    beritas = beritas.filter(b => b.id !== id);

    return NextResponse.json({
      success: true,
      message: 'Berita berhasil dihapus'
    });
  } catch (error) {
    console.error('Error in DELETE /api/berita:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Gagal menghapus berita',
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}