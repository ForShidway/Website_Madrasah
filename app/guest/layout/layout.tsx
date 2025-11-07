import { BeritaProvider } from '@/src/context/BeritaContext';

export default function GuestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <BeritaProvider>
      {children}
    </BeritaProvider>
  );
}