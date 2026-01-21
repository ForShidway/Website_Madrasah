// src/lib/pdfGenerator.ts
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

// ===== INTERFACES =====
interface DataSiswa {
  namaLengkap: string;
  jenisKelamin: string;
  tempatLahir: string;
  tanggalLahir: string;
  nisn?: string;
  agama: string;
  alamatLengkap: string;
  desaNagari: string;
  kecamatan: string;
  kabupatenKota: string;
  nomorHpAktif: string;
  asalSekolah: string;
  nomorIjazah?: string;
  tahunLulus: string;
  jumlahSaudaraKandung?: string;
}

interface DataOrangTua {
  ayah: {
    namaLengkap: string;
    pekerjaan: string;
    pendidikanTerakhir: string;
    noHp: string;
    alamatLengkap: string;
  };
  ibu: {
    namaLengkap: string;
    pekerjaan: string;
    pendidikanTerakhir: string;
    noHp: string;
    alamatLengkap: string;
  };
  wali?: {
    namaLengkap: string;
    pekerjaan: string;
    pendidikanTerakhir: string;
    noHp: string;
    alamatLengkap: string;
  };
}

interface DataTambahan {
  tinggalBersama: string;
  jarakRumahKeMadrasah: {
    latitude: number;
    longitude: number;
    distance: number;
    address: string;
  } | null;
  transportasiKeMadrasah: string;
  hafalanAlQuran?: string;
  prestasiYangPernahDiraih?: string;
}

interface FormulirData {
  noPendaftaran: string;
  dataSiswa: DataSiswa;
  dataOrangTua: DataOrangTua;
  dataTambahan: DataTambahan;
  tanggalDaftar: string;
}

// ===== FUNGSI GENERATE PDF =====
export const generateFormulirPDF = (data: FormulirData) => {
  // Ukuran kertas F4: 210mm x 330mm (atau 8.27 x 13 inch)
  const doc = new jsPDF({
    format: [210, 330],
    unit: 'mm'
  });
  
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15; // Margin sama untuk semua sisi: top, bottom, left, right
  let yPos = margin;

  // ========================================
  // HEADER - Kop Surat (Kompak)
  // ========================================
  
  doc.setFontSize(13);
  doc.setFont('helvetica', 'bold');
  doc.text('FORMULIR PENDAFTARAN PESERTA DIDIK BARU (PPDB)', pageWidth / 2, yPos, { align: 'center' });
  
  yPos += 5.5;
  doc.setFontSize(12);
  doc.text('MADRASAH TSANAWIYAH SWASTA (MTsS) KOTO LAWEH PUNCAK ALAI', pageWidth / 2, yPos, { align: 'center' });
  
  yPos += 5.5;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  
  // Hitung tahun ajaran otomatis berdasarkan tanggal sekarang
  // Sistem tahun ajaran di Indonesia: Juli-Juni
  // Jika bulan Juli-Desember = tahun ajaran baru dimulai
  // Jika bulan Januari-Juni = masih tahun ajaran lama
  const hariIni = new Date();
  const bulanSekarang = hariIni.getMonth() + 1; // 1-12 (Januari = 1, Desember = 12)
  const tahunSekarang = hariIni.getFullYear();
  
  let tahunAjaranMulai: number;
  let tahunAjaranSelesai: number;
  
  if (bulanSekarang >= 7) {
    // Bulan Juli-Desember: tahun ajaran baru sudah dimulai
    // Contoh: Desember 2025 → Tahun Ajaran 2025/2026
    tahunAjaranMulai = tahunSekarang;
    tahunAjaranSelesai = tahunSekarang + 1;
  } else {
    // Bulan Januari-Juni: masih tahun ajaran yang lalu
    // Contoh: Januari 2025 → Tahun Ajaran 2024/2025
    tahunAjaranMulai = tahunSekarang - 1;
    tahunAjaranSelesai = tahunSekarang;
  }
  
  doc.text(`Tahun Pelajaran ${tahunAjaranMulai}/${tahunAjaranSelesai}`, pageWidth / 2, yPos, { align: 'center' });
  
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
  
  yPos += 6;

  // Info Pendaftaran
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text(`No. Pendaftaran: ${data.noPendaftaran}`, margin, yPos);
  
  const tanggalDaftar = new Date(data.tanggalDaftar);
  let tanggalDaftarText = 'Tanggal tidak tersedia';

  if (!isNaN(tanggalDaftar.getTime())) {
    tanggalDaftarText = tanggalDaftar.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  }
  doc.text(`Tanggal: ${tanggalDaftarText}`, pageWidth - margin, yPos, { align: 'right' });
  
  yPos += 6;

  // ========================================
  // A. DATA CALON PESERTA DIDIK
  // ========================================
  doc.setFontSize(10.5);
  doc.setFont('helvetica', 'bold');
  doc.text('A. DATA CALON PESERTA DIDIK', margin, yPos);
  
  yPos += 5;

  const dataSiswaContent: any[] = [
    ['1. Nama Lengkap', `: ${data.dataSiswa.namaLengkap}`],
    ['2. Jenis Kelamin', `: ${data.dataSiswa.jenisKelamin}`],
    ['3. Tempat / Tanggal Lahir', `: ${data.dataSiswa.tempatLahir}, ${new Date(data.dataSiswa.tanggalLahir).toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })}`],
    ['4. NISN', `: ${data.dataSiswa.nisn || '-'}`],
    ['5. Agama', `: ${data.dataSiswa.agama}`],
    ['6. Alamat Lengkap', `: ${data.dataSiswa.alamatLengkap}`],
    ['7. Desa / Nagari', `: ${data.dataSiswa.desaNagari.trim()}`],
    ['8. Kecamatan', `: ${data.dataSiswa.kecamatan.trim()}`],
    ['9. Kabupaten / Kota', `: ${data.dataSiswa.kabupatenKota}`],
    ['10. No. HP Aktif', `: ${data.dataSiswa.nomorHpAktif}`],
    ['11. Asal Sekolah (SD/MI)', `: ${data.dataSiswa.asalSekolah}`],
    ['12. Nomor Ijazah SD/MI', `: ${data.dataSiswa.nomorIjazah || '-'}`],
    ['13. Tahun Lulus', `: ${data.dataSiswa.tahunLulus}`],
    ['14. Jumlah Saudara Kandung', `: ${data.dataSiswa.jumlahSaudaraKandung || '-'}`],
  ];

  autoTable(doc, {
    startY: yPos,
    body: dataSiswaContent,
    theme: 'plain',
    styles: { 
      fontSize: 9,
      cellPadding: 1.2,
    },
    columnStyles: {
      0: { cellWidth: 58, fontStyle: 'normal' },
      1: { cellWidth: 'auto', fontStyle: 'normal' }
    },
  });

  yPos = (doc as any).lastAutoTable.finalY + 5.5;

  // ========================================
  // B. DATA ORANG TUA / WALI
  // ========================================
  doc.setFontSize(10.5);
  doc.setFont('helvetica', 'bold');
  doc.text('B. DATA ORANG TUA / WALI', margin, yPos);
  
  yPos += 5;

  const dataOrangTuaContent: any[] = [
    ['1. Nama Ayah / Ibu / Wali', `: ${data.dataOrangTua.ayah.namaLengkap} / ${data.dataOrangTua.ibu.namaLengkap} / ${data.dataOrangTua.wali?.namaLengkap || '-'}`],
    ['2. Pekerjaan Ayah / Ibu / Wali', `: ${data.dataOrangTua.ayah.pekerjaan} / ${data.dataOrangTua.ibu.pekerjaan} / ${data.dataOrangTua.wali?.pekerjaan || '-'}`],
    ['3. Pendidikan Ayah / Ibu / Wali', `: ${data.dataOrangTua.ayah.pendidikanTerakhir} / ${data.dataOrangTua.ibu.pendidikanTerakhir} / ${data.dataOrangTua.wali?.pendidikanTerakhir || '-'}`],
    ['4. Alamat Ayah / Ibu / Wali', `: ${data.dataOrangTua.ayah.alamatLengkap} / ${data.dataOrangTua.ibu.alamatLengkap} / ${data.dataOrangTua.wali?.alamatLengkap || '-'}`],
    ['5. No. HP Ayah / Ibu / Wali', `: ${data.dataOrangTua.ayah.noHp} / ${data.dataOrangTua.ibu.noHp} / ${data.dataOrangTua.wali?.noHp || '-'}`],
  ];

  autoTable(doc, {
    startY: yPos,
    body: dataOrangTuaContent,
    theme: 'plain',
    styles: { 
      fontSize: 9,
      cellPadding: 1.2,
    },
    columnStyles: {
      0: { cellWidth: 58, fontStyle: 'normal' },
      1: { cellWidth: 'auto', fontStyle: 'normal' }
    },
  });

  yPos = (doc as any).lastAutoTable.finalY + 5.5;

  // ========================================
  // C. DATA TAMBAHAN
  // ========================================
  doc.setFontSize(10.5);
  doc.setFont('helvetica', 'bold');
  doc.text('C. DATA TAMBAHAN', margin, yPos);
  
  yPos += 5;

  const jarak = data.dataTambahan.jarakRumahKeMadrasah;
  const jarakText = jarak && typeof jarak === 'object' 
    ? `${jarak.distance} km` 
    : 'Data tidak tersedia';

  const dataTambahanContent: any[] = [
    ['1. Tinggal Bersama', `: ${data.dataTambahan.tinggalBersama || '-'}`],
    ['2. Jarak ke Madrasah', `: ${jarakText}`],
    ['3. Transportasi', `: ${data.dataTambahan.transportasiKeMadrasah || '-'}`],
    ['4. Hafalan Al-Qur\'an', `: ${data.dataTambahan.hafalanAlQuran || '-'}`],
    ['5. Prestasi', `: ${data.dataTambahan.prestasiYangPernahDiraih || '-'}`],
  ];

  autoTable(doc, {
    startY: yPos,
    body: dataTambahanContent,
    theme: 'plain',
    styles: { 
      fontSize: 9,
      cellPadding: 1.2,
    },
    columnStyles: {
      0: { cellWidth: 58, fontStyle: 'normal' },
      1: { cellWidth: 'auto', fontStyle: 'normal' }
    },
  });

  yPos = (doc as any).lastAutoTable.finalY + 5.5;

  // ========================================
  // D. PERNYATAAN
  // ========================================
  doc.setFontSize(10.5);
  doc.setFont('helvetica', 'bold');
  doc.text('D. PERNYATAAN', margin, yPos);
  
  yPos += 5;

  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  const pernyataan = 'Dengan ini kami menyatakan bahwa data yang kami isikan di atas benar adanya, dan kami bersedia mematuhi seluruh peraturan yang berlaku di MTsS Koto Laweh Puncak Alai.';
  const splitPernyataan = doc.splitTextToSize(pernyataan, pageWidth - (margin * 2));
  doc.text(splitPernyataan, margin, yPos);
  
  yPos += splitPernyataan.length * 4.5 + 6;

  // Tanda Tangan
  const kota = 'Koto Laweh';
  const tanggalSekarang = new Date().toLocaleDateString('id-ID', { 
    day: '2-digit', 
    month: 'long', 
    year: 'numeric' 
  });

  const col1X = 50;
  const col2X = pageWidth - 50;

  doc.text(`${kota}, ${tanggalSekarang}`, col2X, yPos, { align: 'center' });
  
  yPos += 6.5;

  doc.text('Calon Peserta Didik,', col1X, yPos, { align: 'center' });
  doc.text('Orang Tua/Wali,', col2X, yPos, { align: 'center' });
  
  yPos += 20;

  doc.setFont('helvetica', 'bold');
  doc.text(`(${data.dataSiswa.namaLengkap})`, col1X, yPos, { align: 'center' });
  doc.text(`(...........................)`, col2X, yPos, { align: 'center' });

  yPos += 8;

  // ========================================
  // E. DOKUMEN YANG DILAMPIRKAN
  // ========================================
  doc.setFontSize(10.5);
  doc.setFont('helvetica', 'bold');
  doc.text('E. DOKUMEN YANG DILAMPIRKAN', margin, yPos);
  
  yPos += 5;

  doc.setFontSize(10.5);
  doc.setFont('helvetica', 'normal');

  const dokumenList = [
    '• Fotokopi Ijazah SD/MI yang dilegalisir',
    '• Fotokopi SKHU / SKL',
    '• Fotokopi Akta Kelahiran',
    '• Fotokopi Kartu Keluarga (KK)',
    '• Pas Foto 3x4 (3 lembar)',
    '• Fotokopi KTP Orang Tua/Wali',
  ];

  // Buat satu kolom kiri ke bawah
  dokumenList.forEach((item) => {
    doc.text(item, margin + 5, yPos);
    yPos += 4.5;
  });

  yPos += 3;

  // ========================================
  // FOOTER
  // ========================================
  yPos = pageHeight - margin - 4; // Dikurangi 8mm agar ada ruang untuk footer

  doc.setLineWidth(0.3);
  doc.line(margin, yPos, pageWidth - margin, yPos);
  
  yPos += 4;

  doc.setFontSize(9.5);
  doc.setFont('helvetica', 'normal');
  doc.text('MTsS Puncak Alai - Kec. Tanjuang Baru, Kab. Tanah Datar, Prov. Sumatera Barat', pageWidth / 2, yPos, { align: 'center' });

  // ========================================
  // SAVE PDF
  // ========================================
  const fileName = `Formulir_PPDB_${data.noPendaftaran}_${data.dataSiswa.namaLengkap.replace(/\s+/g, '_')}.pdf`;
  doc.save(fileName);
};