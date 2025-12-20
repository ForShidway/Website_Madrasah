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

  const title1 = "Pengumuman Hasil Seleksi Akhir ";
  const title2 = "Penerimaan Peserta Didik Baru (PPDB) MTsS Puncak Alai";
  const title3 = `Tahun Ajaran ${tahunAjaranMulai}/${tahunAjaranSelesai}`;
  let yPos = 18;

  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text(title1, doc.internal.pageSize.getWidth() / 2, yPos, { align: 'center' });
  yPos += 7;
  
  doc.setFontSize(13);
  doc.setFont('helvetica', 'bold');
  doc.text(title2, doc.internal.pageSize.getWidth() / 2, yPos, { align: 'center' });
  yPos += 7;

  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text(title3, doc.internal.pageSize.getWidth() / 2, yPos, { align: 'center' });
  
  const tableStartY = yPos + 10;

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

  // Mengembalikan PDF sebagai Buffer
  const pdfBuffer = Buffer.from(doc.output('arraybuffer'));
  return pdfBuffer;
};