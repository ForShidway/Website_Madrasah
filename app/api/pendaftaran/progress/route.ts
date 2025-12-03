// src/app/api/pendaftaran/progress/route.ts
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/src/lib/authOptions';

interface FormProgress {
  dataSiswa: boolean;
  dataOrangTua: boolean;
  dataTambahan: boolean;
  dokumen: boolean;
  sudahDikirim: boolean;
}

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const userId = session.user.id;

    // Cek localStorage keys (ini akan dicek di client-side, tapi kita kirim struktur)
    // Di sini kita hanya cek apakah sudah pernah submit ke database
    
    const progress: FormProgress = {
      dataSiswa: false,
      dataOrangTua: false,
      dataTambahan: false,
      dokumen: false,
      sudahDikirim: false,
    };

    // Untuk cek progress detail, kita return struktur yang akan diisi di client
    return NextResponse.json({
      success: true,
      progress,
      message: 'Check progress from localStorage in client-side'
    });

  } catch (error) {
    console.error('Error checking progress:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}