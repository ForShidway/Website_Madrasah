
// app/api/berita/[id]/route.ts

import { NextRequest, NextResponse } from 'next/server';

import { getServerSession } from 'next-auth';

import { authOptions } from '@/app/api/auth/[...nextauth]/route';

import prisma from '@/src/lib/prisma';

import { logActivity } from '@/src/lib/activityLogger';



// GET - Ambil berita berdasarkan ID

export async function GET(

  request: NextRequest,

  { params }: { params: Promise<{ id:string }> }

) {

  try {

    const resolvedParams = await params;

    const id = parseInt(resolvedParams.id);

    

    if (isNaN(id)) {

      return NextResponse.json(

        { success: false, message: 'ID berita tidak valid' },

        { status: 400 }

      );

    }



    const berita = await prisma.berita.findUnique({

      where: { id: id },

      include: {

        author: {

          select: { name: true }

        }

      }

    });



    if (!berita) {

      return NextResponse.json(

        { success: false, message: 'Berita tidak ditemukan' },

        { status: 404 }

      );

    }



    return NextResponse.json({

      success: true,

      data: berita

    });

  } catch (error) {

    console.error('Error in GET /api/berita/[id]:', error);

    return NextResponse.json(

      { success: false, message: 'Gagal mengambil data berita', error: (error as Error).message },

      { status: 500 }

    );

  }

}



// PUT - Update berita (Hanya Admin)

export async function PUT(

  request: NextRequest,

  { params }: { params: Promise<{ id: string }> }

) {

  const session = await getServerSession(authOptions);

  if (!session || !session.user?.id) {

      return NextResponse.json({ success: false, message: 'Tidak terautentikasi' }, { status: 401 });

  }



  try {

    const actorId = parseInt(session.user.id);

    const resolvedParams = await params;

    const user = await prisma.user.findUnique({ where: { id: actorId } });



    if (!user || user.role !== 'ADMIN') {

      return NextResponse.json(

        { success: false, message: 'Akses Ditolak: Hanya Admin.' },

        { status: 403 }

      );

    }



    const id = parseInt(resolvedParams.id);

    const body = await request.json();



    if (isNaN(id)) {

      return NextResponse.json({ success: false, message: 'ID berita tidak valid' }, { status: 400 });

    }



    if (!body.judul || !body.isiBerita) {

      return NextResponse.json({ success: false, message: 'Judul dan isi berita harus diisi' }, { status: 400 });

    }



    const updatedBerita = await prisma.berita.update({

      where: { id: id },

      data: {

        judul: body.judul,

        isiBerita: body.isiBerita,

        gambar: body.gambar || null,

        dokumenPdf: body.dokumenPdf || null,

      },

    });



    // Log activity

                await logActivity({

                  actorId: actorId,

                  action: 'UPDATE',

                  targetId: updatedBerita.id.toString(),

                  targetType: 'BERITA',

                  details: updatedBerita.judul,

                });



    return NextResponse.json({

      success: true,

      message: 'Berita berhasil diupdate',

      data: updatedBerita

    });

  } catch (error: any) {

    if (error.code === 'P2025') {

      return NextResponse.json({ success: false, message: 'Berita tidak ditemukan' }, { status: 404 });

    }

    

    console.error('Error in PUT /api/berita/[id]:', error);

    return NextResponse.json(

      { success: false, message: 'Gagal mengupdate berita', error: error.message },

      { status: 500 }

    );

  }

}
