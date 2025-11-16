import GuestLayout from '@/src/components/guest/layout/GuestLayout';
import BeritaDetail from '@/src/components/guest/pages/BeritaDetail';
import prisma from '@/src/lib/prisma';

type Params = { params: { id: string } };

export default async function BeritaPage({ params }: Params) {
  // Unwrap params Promise (Next.js may provide params as a Promise)
  const resolvedParams = (await params) as { id?: string } | undefined;
  const id = Number(resolvedParams?.id);

  let initialData = null;
  try {
    if (!Number.isFinite(id) || isNaN(id)) {
      console.warn(`Invalid id param (guest berita): ${String(resolvedParams?.id)}`);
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
    console.error('Server fetch error for berita (guest):', err);
  }

  return (
    <GuestLayout>
      {/* @ts-ignore - initialData may be null but is serializable */}
      <BeritaDetail initialData={initialData} />
    </GuestLayout>
  );
}