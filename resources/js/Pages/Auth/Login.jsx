import { Head, useForm, Link } from '@inertiajs/react';
import { Shield, Mail, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    function handleSubmit(e) {
        e.preventDefault();
        post('/login');
    }

    return (
        <>
            <Head title="Login" />

            <div className="min-h-screen flex">
                {/* Left side - branding */}
                <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-royal-700 via-royal-600 to-royal-500">
                    <div className="absolute inset-0">
                        <div className="absolute top-20 right-10 w-72 h-72 bg-peach-400/20 rounded-full blur-3xl" />
                        <div className="absolute bottom-20 left-10 w-64 h-64 bg-royal-400/30 rounded-full blur-3xl" />
                    </div>
                    <div className="relative flex flex-col justify-center px-12 lg:px-16">
                        <div className="flex items-center gap-3 mb-12">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
                                <Shield className="h-6 w-6 text-white" />
                            </div>
                            <span className="text-2xl font-bold text-white font-display">WargaKu</span>
                        </div>

                        <h1 className="text-4xl font-extrabold text-white leading-tight font-display mb-6">
                            Selamat Datang di<br />
                            Portal Administrasi<br />
                            <span className="text-peach-300">Perumahan</span>
                        </h1>

                        <p className="text-royal-100 text-lg max-w-md leading-relaxed">
                            Kelola iuran, pembayaran, dan laporan keuangan perumahan Anda dengan mudah dan transparan.
                        </p>

                        <div className="mt-10 flex items-center gap-4">
                            <div className="flex -space-x-3">
                                {['B', 'S', 'A', 'D'].map((initial, i) => (
                                    <div key={i} className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-royal-500 bg-gradient-to-br from-peach-400 to-peach-500 text-xs font-bold text-white">
                                        {initial}
                                    </div>
                                ))}
                            </div>
                            <p className="text-sm text-royal-200">17+ warga aktif menggunakan WargaKu</p>
                        </div>
                    </div>
                </div>

                {/* Right side - login form */}
                <div className="flex w-full lg:w-1/2 items-center justify-center p-6 sm:p-12 bg-slate-50">
                    <div className="w-full max-w-md">
                        {/* Mobile logo */}
                        <div className="flex items-center gap-3 mb-10 lg:hidden">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-royal-600 to-royal-700">
                                <Shield className="h-5 w-5 text-white" />
                            </div>
                            <span className="text-xl font-bold text-slate-800 font-display">WargaKu</span>
                        </div>

                        <div className="space-y-2 mb-8">
                            <h2 className="text-2xl font-bold text-slate-800 font-display">Masuk ke Akun</h2>
                            <p className="text-slate-500">Silakan login dengan kredensial yang diberikan admin.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
                                <div className="relative">
                                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                                    <input
                                        type="email"
                                        value={data.email}
                                        onChange={e => setData('email', e.target.value)}
                                        className="input-field pl-11"
                                        placeholder="contoh@email.com"
                                    />
                                </div>
                                {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
                                <div className="relative">
                                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        value={data.password}
                                        onChange={e => setData('password', e.target.value)}
                                        className="input-field pl-11 pr-11"
                                        placeholder="••••••••"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                    >
                                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                                    </button>
                                </div>
                                {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password}</p>}
                            </div>

                            <div className="flex items-center">
                                <input
                                    type="checkbox"
                                    id="remember"
                                    checked={data.remember}
                                    onChange={e => setData('remember', e.target.checked)}
                                    className="h-4 w-4 rounded border-slate-300 text-royal-600 focus:ring-royal-500"
                                />
                                <label htmlFor="remember" className="ml-2 text-sm text-slate-600">
                                    Ingat saya
                                </label>
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-royal-600 to-royal-700 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-royal-500/25 hover:from-royal-700 hover:to-royal-800 transition-all duration-200 disabled:opacity-50"
                            >
                                {processing ? 'Memproses...' : 'Masuk'}
                                {!processing && <ArrowRight className="h-5 w-5" />}
                            </button>
                        </form>

                        <div className="mt-8 rounded-xl bg-royal-50 border border-royal-100 p-4">
                            <p className="text-xs font-medium text-royal-700 mb-2">Demo Credentials:</p>
                            <div className="space-y-1 text-xs text-royal-600">
                                <p><strong>Admin:</strong> admin@wargaku.com / password</p>
                                <p><strong>Warga:</strong> budi.santoso@mail.com / password</p>
                            </div>
                        </div>

                        <p className="mt-6 text-center text-sm text-slate-400">
                            <Link href="/" className="text-royal-600 hover:text-royal-700 font-medium">
                                ← Kembali ke Beranda
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
