import GuestLayout from '@/src/components/guest/layout/GuestLayout';
import BeritaDetail from '@/src/components/guest/pages/BeritaDetail';
import prisma from '@/src/lib/prisma';

type Params = { params: { id: string } };

export default async function BeritaDetailPage({ params }: Params) {
  // In Next.js 16 params may be a Promise; unwrap it safely
  const resolvedParams = (await params) as { id?: string } | undefined;
  const id = Number(resolvedParams?.id);

  // Server-side fetch using Prisma to guarantee data availability
  let initialData = null;
  try {
    if (!Number.isFinite(id) || isNaN(id)) {
      console.warn(`Invalid id param (berita): ${String(resolvedParams?.id)}`);
    } else {
      const berita = await prisma.berita.findUnique({
        where: { id },
        include: { author: { select: { name: true } } },
      });

      if (berita) {
        initialData = {
          id: berita.id,
          judul: berita.judul,
          isiBerita: berita.isiBerita,
          gambar: berita.gambar || null,
          dokumenPdf: berita.dokumenPdf || null,
          tanggal: berita.tanggal.toISOString(),
          author: berita.author ? { name: berita.author.name } : null,
        };
      }
    }
  } catch (err) {
    // Server-side errors will be visible in terminal; fallback to client fetch
    console.error('Server fetch error for berita:', err);
  }

  return (
    <GuestLayout>
      {/* Pass initialData (can be null) to client component */}
      {/* eslint-disable-next-line @typescript-eslint/ban-ts-comment */}
      {/* @ts-ignore */}
      <BeritaDetail initialData={initialData} />
    </GuestLayout>
  );
}

