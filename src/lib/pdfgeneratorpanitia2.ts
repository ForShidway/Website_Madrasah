// src/lib/pdfGeneratorPanitia.ts
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

// Definisikan tipe data untuk pendaftar agar lebih aman
interface Pendaftar {
  noPendaftaran: string;
  namaLengkap: string;
  nisn: string | null;
  status: string;
  asalSekolah: string;
}

export const generatePanitiaReportPDF = (pendaftar: Pendaftar[]): Buffer => {
  const doc = new jsPDF('p', 'mm', 'a4');
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15;
  let yPos = margin;

  // ========================================
  // HEADER
  // ========================================
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('PENGUMUMAN HASIL SELEKSI AKHIR', pageWidth / 2, yPos, { align: 'center' });
  
  yPos += 5.5;
  doc.setFontSize(14);
  doc.text('PENERIMAAN PESERTA DIDIK BARU (PPDB)', pageWidth / 2, yPos, { align: 'center' });

  yPos += 5.5;
  doc.setFontSize(12);
  doc.text('MADRASAH TSANAWIYAH SWASTA (MTsS) KOTO LAWEH PUNCAK ALAI', pageWidth / 2, yPos, { align: 'center' });

  // Hitung tahun ajaran
  const hariIni = new Date();
  const bulanSekarang = hariIni.getMonth() + 1;
  const tahunSekarang = hariIni.getFullYear();
  let tahunAjaranMulai = bulanSekarang >= 7 ? tahunSekarang : tahunSekarang - 1;
  let tahunAjaranSelesai = tahunAjaranMulai + 1;
  
  yPos += 5.5;
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.text(`Tahun Ajaran ${tahunAjaranMulai}/${tahunAjaranSelesai}`, pageWidth / 2, yPos, { align: 'center' });
  
  yPos += 4.5;
  doc.setFontSize(9);
  doc.text('Kec. Tanjuang Baru, Kab. Tanah Datar, Prov. Sumatera Barat', pageWidth / 2, yPos, { align: 'center' });
  
  // Garis pemisah
  yPos += 4;
  doc.setLineWidth(0.8);
  doc.line(margin, yPos, pageWidth - margin, yPos);
  yPos += 0.3;
  doc.setLineWidth(0.3);
  doc.line(margin, yPos, pageWidth - margin, yPos);

  const tableStartY = yPos + 8;

  // ========================================
  // TABLE
  // ========================================
  const tableColumn = ["No", "No. Pendaftaran", "Nama Lengkap", "NISN", "Asal Sekolah"];
  const tableRows: (string | number)[][] = [];

  pendaftar.forEach((item, index) => {
    const pendaftarData = [
      index + 1,
      item.noPendaftaran,
      item.namaLengkap,
      item.nisn || '-',
      item.asalSekolah,
    ];
    tableRows.push(pendaftarData);
  });

  autoTable(doc, {
    head: [tableColumn],
    body: tableRows,
    startY: tableStartY,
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

  // ========================================
  // FOOTER
  // ========================================
  let footerY = pageHeight - margin;
  doc.setLineWidth(0.3);
  doc.line(margin, footerY, pageWidth - margin, footerY);
  
  footerY += 4;
  doc.setFontSize(9.5);
  doc.setFont('helvetica', 'normal');
  doc.text('MTsS Puncak Alai - Kec. Tanjuang Baru, Kab. Tanah Datar, Prov. Sumatera Barat', pageWidth / 2, footerY, { align: 'center' });

  // Mengembalikan PDF sebagai Buffer
  const pdfBuffer = Buffer.from(doc.output('arraybuffer'));
  return pdfBuffer;
};
