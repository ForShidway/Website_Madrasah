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
  
  // Definisi konstanta halaman
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 15;
  
  // Hitung tahun ajaran otomatis berdasarkan tanggal sekarang
  const hariIni = new Date();
  const bulanSekarang = hariIni.getMonth() + 1; // 1-12 (Januari = 1, Desember = 12)
  const tahunSekarang = hariIni.getFullYear();
  
  let tahunAjaranMulai: number;
  let tahunAjaranSelesai: number;
  
  if (bulanSekarang >= 7) {
    // Bulan Juli-Desember: tahun ajaran baru sudah dimulai
    tahunAjaranMulai = tahunSekarang;
    tahunAjaranSelesai = tahunSekarang + 1;
  } else {
    // Bulan Januari-Juni: masih tahun ajaran yang lalu
    tahunAjaranMulai = tahunSekarang - 1;
    tahunAjaranSelesai = tahunSekarang;
  }

  // Mulai posisi Y
  let yPos = 20;
  
  // HEADER - Kop Surat
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('MADRASAH TSANAWIYAH (MTSS) PUNCAK ALAI', pageWidth / 2, yPos, { align: 'center' });
  
  yPos += 6;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('Jorong Koto Laweh, Nagari Tanjuang Alam, Kec. Tanjuang Baru, Kab. Tanah Datar, Prov. Sumatera Barat', pageWidth / 2, yPos, { align: 'center' });
  
    yPos += 6;
  doc.setFontSize(9);
  doc.text('Email: mtss.puncakalai@gmail.com', pageWidth / 2, yPos, { align: 'center' });

  // Garis pemisah
  yPos += 3;
  doc.setLineWidth(0.8);
  doc.line(margin, yPos, pageWidth - margin, yPos);
  yPos += 0.5;
  doc.setLineWidth(0.3);
  doc.line(margin, yPos, pageWidth - margin, yPos);
  
  // Spasi sebelum judul pengumuman
  yPos += 10;

  // JUDUL PENGUMUMAN
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('Pengumuman Hasil Seleksi Akhir', pageWidth / 2, yPos, { align: 'center' });
  
  yPos += 7;
  doc.setFontSize(11);
  doc.text(`Penerimaan Peserta Didik Baru (PPDB) Tahun Ajaran ${tahunAjaranMulai}/${tahunAjaranSelesai}`, pageWidth / 2, yPos, { align: 'center' });
  
  // Spasi sebelum tabel
  yPos += 10;

  // TABEL DATA PENDAFTAR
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
    startY: yPos,
    theme: 'grid',
    styles: {
      fontSize: 9,
      cellPadding: 3
    },
    headStyles: {
      fillColor: [41, 128, 185], // Warna biru
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      halign: 'center',
      lineColor: [0, 0, 0],
      lineWidth: 0.1
    },
    bodyStyles: {
      textColor: [0, 0, 0],
      lineColor: [0, 0, 0],
      lineWidth: 0.1
    },
    columnStyles: {
      0: { halign: 'center', cellWidth: 12 }, // No
      1: { halign: 'center', cellWidth: 30 }, // No. Pendaftaran
      2: { halign: 'left', cellWidth: 50 },   // Nama Lengkap
      3: { halign: 'center', cellWidth: 25 }, // NISN
      4: { halign: 'left', cellWidth: 'auto' } // Asal Sekolah
    },
    margin: { left: margin, right: margin }
  });

  // Footer - Informasi Tambahan
  const finalY = (doc as any).lastAutoTable.finalY || yPos + 20;
  
  doc.setFontSize(8);
  doc.setFont('helvetica', 'italic');
  doc.text(
    `Dicetak pada: ${hariIni.toLocaleDateString('id-ID', { 
      day: '2-digit', 
      month: 'long', 
      year: 'numeric' 
    })}`,
    pageWidth / 2,
    finalY + 10,
    { align: 'center' }
  );

  // Mengembalikan PDF sebagai Buffer
  const pdfBuffer = Buffer.from(doc.output('arraybuffer'));
  return pdfBuffer;
};