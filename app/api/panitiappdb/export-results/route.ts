import { NextResponse } from 'next/server';
import prisma from '@/src/lib/prisma';
import { generatePanitiaReportPDF } from '@/src/lib/pdfGeneratorPanitia';

export async function GET() {
  try {
    // Ambil data yang diterima dan ditolak (sama dengan halaman pendaftar)
    const pendaftar = await prisma.dataSiswa.findMany({
      where: {
        status: 'DITERIMA',
      },
      select: {
        noPendaftaran: true,
        namaLengkap: true,
        nisn: true,
        status: true,
        asalSekolah: true,
      },
      orderBy: [
        {
          namaLengkap: 'asc', // Kemudian urutkan berdasarkan nama
        },
      ],
    });

    // Gunakan generator untuk membuat PDF dalam bentuk buffer
    const pdfBuffer = generatePanitiaReportPDF(pendaftar);
    
    const timestamp = new Date().toLocaleDateString('id-ID', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).replace(/\//g, '-');

    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="Hasil_PPDB_${timestamp}.pdf"`,
        'Cache-Control': 'no-store, max-age=0'
      }
    });

  } catch (error) {
    console.error('[API Export Results] Error:', error);
    return NextResponse.json({
      success: false,
      message: 'Gagal mengunduh hasil PPDB'
    }, { status: 500 });
  }
}
