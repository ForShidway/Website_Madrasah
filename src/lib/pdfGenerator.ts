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
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  let yPos = 15;

  // ========================================
  // HEADER - Kop Surat
  // ========================================
  
  // Logo (opsional - uncomment jika ada logo)
  // try {
  //   doc.addImage('/logo-mtss.png', 'PNG', 15, yPos, 20, 20);
  // } catch (e) {
  //   console.log('Logo tidak ditemukan');
  // }

  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('FORMULIR PENDAFTARAN PESERTA DIDIK BARU (PPDB)', pageWidth / 2, yPos, { align: 'center' });
  
  yPos += 6;
  doc.setFontSize(12);
  doc.text('MADRASAH TSANAWIYAH SWASTA (MTsS)', pageWidth / 2, yPos, { align: 'center' });
  
  yPos += 6;
  doc.text('KOTO LAWEH PUNCAK ALAI', pageWidth / 2, yPos, { align: 'center' });
  
  yPos += 6;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('Tahun Pelajaran 2024/2025', pageWidth / 2, yPos, { align: 'center' });
  
  yPos += 4;
  doc.setFontSize(9);
  doc.text('Kecamatan Tanjuang Baru, Kabupaten Tanah Datar, Provinsi Sumatera Barat', pageWidth / 2, yPos, { align: 'center' });
  
  // Garis pemisah ganda
  yPos += 4;
  doc.setLineWidth(1);
  doc.line(15, yPos, pageWidth - 15, yPos);
  yPos += 0.5;
  doc.setLineWidth(0.5);
  doc.line(15, yPos, pageWidth - 15, yPos);
  
  yPos += 8;

  // Info Pendaftaran
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text(`No. Pendaftaran: ${data.noPendaftaran}`, 15, yPos);
  
  const tanggalDaftar = new Date(data.tanggalDaftar);
  let tanggalDaftarText = 'Tanggal tidak tersedia';

  if (!isNaN(tanggalDaftar.getTime())) { // Check if dateObj is a valid date
    tanggalDaftarText = tanggalDaftar.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  }
  doc.text(`Tanggal: ${tanggalDaftarText}`, pageWidth - 15, yPos, { align: 'right' });
  
  yPos += 8;

  // ========================================
  // A. DATA CALON PESERTA DIDIK
  // ========================================
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text('A. DATA CALON PESERTA DIDIK', 15, yPos);
  
  yPos += 6;

  const dataSiswaContent: any[] = [
    ['1. Nama Lengkap', `: ${data.dataSiswa.namaLengkap}`],
    ['2. Jenis Kelamin', `: ${data.dataSiswa.jenisKelamin}`],
    ['3. Tempat / Tanggal Lahir', `: ${data.dataSiswa.tempatLahir}, ${new Date(data.dataSiswa.tanggalLahir).toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })}`],
    ['4. NISN', `: ${data.dataSiswa.nisn || '-'}`],
    ['5. Agama', `: ${data.dataSiswa.agama}`],
    ['6. Alamat Lengkap', `: ${data.dataSiswa.alamatLengkap}`],
    ['7. Desa / Nagari', `: ${data.dataSiswa.desaNagari}`],
    ['8. Kecamatan', `: ${data.dataSiswa.kecamatan}`],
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
      cellPadding: 1.5,
    },
    columnStyles: {
      0: { cellWidth: 60, fontStyle: 'normal' },
      1: { cellWidth: 'auto', fontStyle: 'normal' }
    },
  });

  yPos = (doc as any).lastAutoTable.finalY + 8;

  // ========================================
  // B. DATA ORANG TUA / WALI
  // ========================================
  if (yPos > 240) {
    doc.addPage();
    yPos = 15;
  }

  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text('B. DATA ORANG TUA / WALI', 15, yPos);
  
  yPos += 6;

  const dataOrangTuaContent: any[] = [
    ['1. Nama Lengkap Ayah', `: ${data.dataOrangTua.ayah.namaLengkap}`],
    ['    Nama Lengkap Ibu', `: ${data.dataOrangTua.ibu.namaLengkap}`],
  ];

  if (data.dataOrangTua.wali?.namaLengkap) {
    dataOrangTuaContent.push(['    Nama Lengkap Wali', `: ${data.dataOrangTua.wali.namaLengkap}`]);
  } else {
    dataOrangTuaContent.push(['    Nama Lengkap Wali', `: -`]);
  }

  dataOrangTuaContent.push(
    ['2. Pekerjaan Ayah', `: ${data.dataOrangTua.ayah.pekerjaan}`],
    ['    Pekerjaan Ibu', `: ${data.dataOrangTua.ibu.pekerjaan}`],
  );

  if (data.dataOrangTua.wali?.pekerjaan) {
    dataOrangTuaContent.push(['    Pekerjaan Wali', `: ${data.dataOrangTua.wali.pekerjaan}`]);
  } else {
    dataOrangTuaContent.push(['    Pekerjaan Wali', `: -`]);
  }

  dataOrangTuaContent.push(
    ['3. Pendidikan Terakhir Ayah', `: ${data.dataOrangTua.ayah.pendidikanTerakhir}`],
    ['    Pendidikan Terakhir Ibu', `: ${data.dataOrangTua.ibu.pendidikanTerakhir}`],
  );

  if (data.dataOrangTua.wali?.pendidikanTerakhir) {
    dataOrangTuaContent.push(['    Pendidikan Terakhir Wali', `: ${data.dataOrangTua.wali.pendidikanTerakhir}`]);
  } else {
    dataOrangTuaContent.push(['    Pendidikan Terakhir Wali', `: -`]);
  }

  dataOrangTuaContent.push(
    ['4. Alamat Lengkap Ayah', `: ${data.dataOrangTua.ayah.alamatLengkap}`],
    ['    Alamat Lengkap Ibu', `: ${data.dataOrangTua.ibu.alamatLengkap}`],
  );

  if (data.dataOrangTua.wali?.alamatLengkap) {
    dataOrangTuaContent.push(['    Alamat Lengkap Wali', `: ${data.dataOrangTua.wali.alamatLengkap}`]);
  } else {
    dataOrangTuaContent.push(['    Alamat Lengkap Wali', `: -`]);
  }

  dataOrangTuaContent.push(
    ['5. No. HP Ayah', `: ${data.dataOrangTua.ayah.noHp}`],
    ['    No. HP Ibu', `: ${data.dataOrangTua.ibu.noHp}`],
  );

  if (data.dataOrangTua.wali?.noHp) {
    dataOrangTuaContent.push(['    No. HP Wali', `: ${data.dataOrangTua.wali.noHp}`]);
  } else {
    dataOrangTuaContent.push(['    No. HP Wali', `: -`]);
  }

  autoTable(doc, {
    startY: yPos,
    body: dataOrangTuaContent,
    theme: 'plain',
    styles: { 
      fontSize: 9,
      cellPadding: 1.5,
    },
    columnStyles: {
      0: { cellWidth: 60, fontStyle: 'normal' },
      1: { cellWidth: 'auto', fontStyle: 'normal' }
    },
  });

  yPos = (doc as any).lastAutoTable.finalY + 8;

  // ========================================
  // C. DATA TAMBAHAN
  // ========================================
  if (yPos > 220) {
    doc.addPage();
    yPos = 15;
  }

  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text('C. DATA TAMBAHAN', 15, yPos);
  
  yPos += 6;

  const jarak = data.dataTambahan.jarakRumahKeMadrasah;
  const jarakText = jarak && typeof jarak === 'object' 
    ? `${jarak.distance} km` 
    : 'Data tidak tersedia';

  const dataTambahanContent: any[] = [
    ['1. Tinggal Bersama', `: ${data.dataTambahan.tinggalBersama || '-'}`],
    ['2. Jarak Rumah ke Madrasah', `: ${jarakText}`],
    ['3. Transportasi ke Madrasah', `: ${data.dataTambahan.transportasiKeMadrasah || '-'}`],
    ['4. Hafalan Al-Qur\'an (jika ada)', `: ${data.dataTambahan.hafalanAlQuran || '-'}`],
    ['5. Prestasi yang Pernah Diraih', `: ${data.dataTambahan.prestasiYangPernahDiraih || '-'}`],
  ];

  autoTable(doc, {
    startY: yPos,
    body: dataTambahanContent,
    theme: 'plain',
    styles: { 
      fontSize: 9,
      cellPadding: 1.5,
    },
    columnStyles: {
      0: { cellWidth: 60, fontStyle: 'normal' },
      1: { cellWidth: 'auto', fontStyle: 'normal' }
    },
  });

  yPos = (doc as any).lastAutoTable.finalY + 10;

  // ========================================
  // D. PERNYATAAN
  // ========================================
  if (yPos > 210) {
    doc.addPage();
    yPos = 15;
  }

  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text('D. PERNYATAAN CALON PESERTA DIDIK DAN ORANG TUA/WALI', 15, yPos);
  
  yPos += 6;

  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  const pernyataan = 'Dengan ini kami menyatakan bahwa data yang kami isikan di atas benar adanya, dan kami bersedia mematuhi seluruh peraturan yang berlaku di MTsS Koto Laweh Puncak Alai.';
  const splitPernyataan = doc.splitTextToSize(pernyataan, pageWidth - 30);
  doc.text(splitPernyataan, 15, yPos);
  
  yPos += splitPernyataan.length * 5 + 8;

  // Tanda Tangan
  const kota = 'Koto Laweh';
  const tanggalSekarang = new Date().toLocaleDateString('id-ID', { 
    day: '2-digit', 
    month: 'long', 
    year: 'numeric' 
  });

  // Define signature columns X positions
  const col1X = 40;
  const col2X = pageWidth - 60;

  // Position the date aligned with the parent's signature column
  doc.text(`${kota}, ${tanggalSekarang}`, col2X, yPos, { align: 'center' });
  
  yPos += 8;

  // Kolom Tanda Tangan
  doc.text('Calon Peserta Didik,', col1X, yPos, { align: 'center' });
  doc.text('Orang Tua/Wali,', col2X, yPos, { align: 'center' });
  
  yPos += 20;

  doc.setFont('helvetica', 'bold');
  doc.text(`(${data.dataSiswa.namaLengkap})`, col1X, yPos, { align: 'center' });
  doc.text(`(...................................)`, col2X, yPos, { align: 'center' });

  yPos += 10;

  // ========================================
  // E. DOKUMEN YANG DILAMPIRKAN
  // ========================================
  if (yPos > 230) {
    doc.addPage();
    yPos = 15;
  }

  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text('E. DOKUMEN YANG DILAMPIRKAN', 15, yPos);
  
  yPos += 6;

  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');

  const dokumenList = [
    '☑ Fotokopi Ijazah SD/MI yang dilegalisir',
    '☑ Fotokopi SKHU / SKL',
    '☑ Fotokopi Akta Kelahiran',
    '☑ Fotokopi Kartu Keluarga (KK)',
    '☑ Pas Foto 3x4 (3 lembar)',
    '☑ Fotokopi KTP Orang Tua/Wali',
  ];

  dokumenList.forEach((item) => {
    doc.text(item, 20, yPos);
    yPos += 5;
  });

  // ========================================
  // FOOTER - Alamat Madrasah
  // ========================================
  yPos = pageHeight - 25;

  doc.setLineWidth(0.5);
  doc.line(15, yPos, pageWidth - 15, yPos);
  
  yPos += 5;

  
  
  yPos += 4;

  doc.setFont('helvetica', 'normal');
  doc.text('MTsS Koto Laweh Puncak Alai', pageWidth / 2, yPos, { align: 'center' });
  
  yPos += 4;

  doc.text('Kecamatan Tanjuang Baru, Kabupaten Tanah Datar, Provinsi Sumatera Barat', pageWidth / 2, yPos, { align: 'center' });

  // ========================================
  // SAVE PDF
  // ========================================
  const fileName = `Formulir_PPDB_${data.noPendaftaran}_${data.dataSiswa.namaLengkap.replace(/\s+/g, '_')}.pdf`;
  doc.save(fileName);
};