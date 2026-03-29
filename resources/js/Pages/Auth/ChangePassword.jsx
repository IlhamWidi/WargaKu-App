import { Head, useForm, usePage } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';
import ResidentLayout from '../../Layouts/ResidentLayout';
import { Lock, KeyRound, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

function ChangePasswordForm() {
    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);

    const { data, setData, put, processing, errors } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    function handleSubmit(e) {
        e.preventDefault();
        put('/change-password');
    }

    return (
        <div className="max-w-lg">
            <div className="card-premium">
                <div className="flex items-center gap-3 mb-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-royal-500 to-royal-700">
                        <KeyRound className="h-5 w-5 text-white" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-slate-800">Ubah Password</h3>
                        <p className="text-sm text-slate-500">Pastikan menggunakan password yang kuat</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Password Lama</label>
                        <div className="relative">
                            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                            <input
                                type={showCurrent ? 'text' : 'password'}
                                value={data.current_password}
                                onChange={e => setData('current_password', e.target.value)}
                                className="input-field pl-11 pr-11"
                            />
                            <button type="button" onClick={() => setShowCurrent(!showCurrent)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                                {showCurrent ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                            </button>
                        </div>
                        {errors.current_password && <p className="mt-1 text-sm text-red-500">{errors.current_password}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Password Baru</label>
                        <div className="relative">
                            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                            <input
                                type={showNew ? 'text' : 'password'}
                                value={data.password}
                                onChange={e => setData('password', e.target.value)}
                                className="input-field pl-11 pr-11"
                            />
                            <button type="button" onClick={() => setShowNew(!showNew)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                                {showNew ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                            </button>
                        </div>
                        {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Konfirmasi Password Baru</label>
                        <input
                            type="password"
                            value={data.password_confirmation}
                            onChange={e => setData('password_confirmation', e.target.value)}
                            className="input-field"
                        />
                    </div>

                    <button type="submit" disabled={processing} className="btn-primary w-full">
                        {processing ? 'Menyimpan...' : 'Simpan Password Baru'}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default function ChangePassword() {
    const { auth } = usePage().props;
    const isAdmin = auth.user?.role === 'admin' || auth.user?.role === 'super_admin';

    if (isAdmin) {
        return (
            <AdminLayout title="Ubah Password">
                <Head title="Ubah Password" />
                <ChangePasswordForm />
            </AdminLayout>
        );
    }

    return (
        <ResidentLayout title="Ubah Password">
            <Head title="Ubah Password" />
            <ChangePasswordForm />
        </ResidentLayout>
    );
}
