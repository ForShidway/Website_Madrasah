import { NextResponse } from 'next/server';
import prisma from '@/src/lib/prisma';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

export async function GET() {
  try {
    // Ambil data yang diterima dan ditolak (sama dengan halaman pendaftar)
    const pendaftar = await prisma.dataSiswa.findMany({
      where: {
        status: {
          in: ['DITERIMA', 'DITOLAK'] as any,
        },
      },
      select: {
        noPendaftaran: true,
        namaLengkap: true,
        nisn: true,
        status: true,
      },
      orderBy: [
        {
          status: 'asc', // DITERIMA dulu baru DITOLAK
        },
        {
          namaLengkap: 'asc', // Kemudian urutkan berdasarkan nama
        },
      ],
    });

    // Generate PDF seperti di halaman pendaftar
    const doc = new jsPDF('p', 'mm', 'a4');
    
    const title = "Laporan Pendaftaran Calon Siswa Baru";
    const subtitle = "Status: Diterima dan Ditolak";
    const generatedDate = `Dicetak pada: ${new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })}`;

    doc.setFontSize(16);
    doc.text(title, doc.internal.pageSize.getWidth() / 2, 15, { align: 'center' });
    doc.setFontSize(12);
    doc.text(subtitle, doc.internal.pageSize.getWidth() / 2, 22, { align: 'center' });
    doc.setFontSize(10);
    doc.text(generatedDate, doc.internal.pageSize.getWidth() / 2, 29, { align: 'center' });

    const tableColumn = ["No", "No. Pendaftaran", "Nama Lengkap", "NISN", "Keterangan"];
    const tableRows: (string | number)[][] = [];

    pendaftar.forEach((item, index) => {
      const pendaftarData = [
        index + 1,
        item.noPendaftaran,
        item.namaLengkap,
        item.nisn || '-',
        item.status === 'DITERIMA' ? 'Diterima' : 'Ditolak'
      ];
      tableRows.push(pendaftarData);
    });

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 35,
      theme: 'grid',
      headStyles: {
        fillColor: [255, 255, 255],
        textColor: [0, 0, 0],
        fontStyle: 'bold',
        lineColor: [0, 0, 0],
        lineWidth: 0.1
      },
      bodyStyles: {
        textColor: [0, 0, 0],
        lineColor: [0, 0, 0],
        lineWidth: 0.1
      }
    });

    // Get PDF as bytes
    const pdfBuffer = Buffer.from(doc.output('arraybuffer'));
    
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
