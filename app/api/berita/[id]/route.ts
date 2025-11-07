import { NextRequest, NextResponse } from 'next/server';

// Simulasi database - Array kosong untuk memulai tanpa data dummy
// PENTING: Ini harus diganti dengan database real
let beritas: Array<{
  id: number;
  judul: string;
  isiBerita: string;
  gambar: string;
  dokumenPdf: string;
  tanggal: string;
}> = [];

// GET - Ambil berita berdasarkan ID
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id);

    // Validasi ID
    if (isNaN(id)) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'ID berita tidak valid' 
        },
        { status: 400 }
      );
    }

    const berita = beritas.find(b => b.id === id);

    if (!berita) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'Berita tidak ditemukan' 
        },
        { status: 404 }
      );
    }

    // Tambahkan author info untuk kompatibilitas dengan BeritaDetail
    return NextResponse.json({
      success: true,
      data: {
        ...berita,
        author: {
          name: 'Admin MTS Puncak Alai'
        }
      }
    });
  } catch (error) {
    console.error('Error in GET /api/berita/[id]:', error);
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

// PUT - Update berita
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id);
    const body = await request.json();

    // Validasi ID
    if (isNaN(id)) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'ID berita tidak valid' 
        },
        { status: 400 }
      );
    }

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

    const index = beritas.findIndex(b => b.id === id);
    
    if (index === -1) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'Berita tidak ditemukan' 
        },
        { status: 404 }
      );
    }

    // Update berita dengan mempertahankan tanggal asli
    beritas[index] = {
      ...beritas[index],
      judul: body.judul,
      isiBerita: body.isiBerita,
      gambar: body.gambar || beritas[index].gambar,
      dokumenPdf: body.dokumenPdf || beritas[index].dokumenPdf
    };

    return NextResponse.json({
      success: true,
      message: 'Berita berhasil diupdate',
      data: beritas[index]
    });
  } catch (error) {
    console.error('Error in PUT /api/berita/[id]:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Gagal mengupdate berita',
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}