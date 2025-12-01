//app/api/guest/ppdb/page.tsx

import GuestLayout from '@/src/components/guest/layout/GuestLayout';
import Ppdb from '@/src/components/guest/pages/Ppdb';

export const dynamic = 'force-dynamic';

export default function PpdbPage() {
    return (
        <GuestLayout>
            <Ppdb />
        </GuestLayout>
    )    
}