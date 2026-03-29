import { Head, Link } from '@inertiajs/react';
import ResidentLayout from '../../Layouts/ResidentLayout';
import { AlertCircle } from 'lucide-react';

export default function NoProfile() {
    return (
        <ResidentLayout title="Profil Tidak Ditemukan">
            <Head title="Profil Tidak Ditemukan" />

            <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
                <div className="h-20 w-20 rounded-full bg-amber-100 flex items-center justify-center mb-6">
                    <AlertCircle className="h-10 w-10 text-amber-500" />
                </div>
                <h2 className="text-xl font-bold text-slate-800 mb-2">Profil Belum Terdaftar</h2>
                <p className="text-slate-500 max-w-md mb-6">
                    Akun Anda belum terhubung dengan data penghuni. Silakan hubungi pengurus RT untuk mendaftarkan data Anda.
                </p>
                <Link href="/resident/dashboard" className="btn-primary">
                    Kembali ke Dashboard
                </Link>
            </div>
        </ResidentLayout>
    );
}
