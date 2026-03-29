import { Head, Link } from '@inertiajs/react';
import {
    Shield, Home, CreditCard, BarChart3, Users, ArrowRight,
    CheckCircle, Building2, Clock, FileText, Sparkles, ChevronRight,
    Receipt, MapPin, Phone, Mail, Globe, Camera
} from 'lucide-react';

export default function Landing() {
    return (
        <>
            <Head title="WargaKu - Sistem Administrasi Perumahan Modern" />

            <div className="min-h-screen bg-white">
                {/* Navbar */}
                <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-white/80 backdrop-blur-xl">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex h-16 items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-royal-600 to-royal-700 shadow-lg shadow-royal-500/25">
                                    <Shield className="h-5 w-5 text-white" />
                                </div>
                                <span className="text-xl font-bold text-slate-800 font-display">WargaKu</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Link
                                    href="/login"
                                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-royal-600 to-royal-700 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-royal-500/25 hover:from-royal-700 hover:to-royal-800 transition-all duration-200"
                                >
                                    Masuk
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </nav>

                {/* Hero Section */}
                <section className="relative overflow-hidden pt-16">
                    <div className="absolute inset-0 bg-gradient-to-br from-royal-50 via-white to-peach-50" />
                    <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-peach-200/30 to-peach-300/20 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-royal-200/30 to-royal-300/20 rounded-full blur-3xl" />

                    <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <div className="space-y-8">
                                <div className="inline-flex items-center gap-2 rounded-full bg-royal-100/60 px-4 py-1.5 text-sm font-medium text-royal-700 backdrop-blur-sm border border-royal-200/50">
                                    <Sparkles className="h-4 w-4" />
                                    Platform Administrasi Perumahan #1
                                </div>

                                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight font-display">
                                    Kelola Perumahan{' '}
                                    <span className="bg-gradient-to-r from-royal-600 to-royal-500 bg-clip-text text-transparent">
                                        Lebih Cerdas
                                    </span>{' '}
                                    & Efisien
                                </h1>

                                <p className="text-lg text-slate-600 max-w-lg leading-relaxed">
                                    WargaKu membantu pengelolaan administrasi RT/RW perumahan dengan sistem iuran otomatis,
                                    pelacakan pembayaran real-time, dan laporan keuangan yang transparan.
                                </p>

                                <div className="flex flex-col sm:flex-row gap-4">
                                    <Link
                                        href="/login"
                                        className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-royal-600 to-royal-700 px-8 py-4 text-base font-semibold text-white shadow-xl shadow-royal-500/25 hover:from-royal-700 hover:to-royal-800 transition-all duration-300 hover:shadow-2xl hover:shadow-royal-500/30 hover:-translate-y-0.5"
                                    >
                                        Mulai Sekarang
                                        <ArrowRight className="h-5 w-5" />
                                    </Link>
                                    <a
                                        href="#features"
                                        className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-slate-200 bg-white px-8 py-4 text-base font-semibold text-slate-700 hover:border-royal-300 hover:text-royal-700 transition-all duration-300"
                                    >
                                        Pelajari Fitur
                                    </a>
                                </div>

                                {/* Trust indicators */}
                                <div className="flex items-center gap-6 pt-4">
                                    <div className="flex items-center gap-2">
                                        <CheckCircle className="h-5 w-5 text-emerald-500" />
                                        <span className="text-sm text-slate-600">100% Gratis</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <CheckCircle className="h-5 w-5 text-emerald-500" />
                                        <span className="text-sm text-slate-600">Data Aman</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <CheckCircle className="h-5 w-5 text-emerald-500" />
                                        <span className="text-sm text-slate-600">Mudah Digunakan</span>
                                    </div>
                                </div>
                            </div>

                            {/* Hero visual - 3D-style illustration card */}
                            <div className="relative hidden lg:block">
                                <div className="relative">
                                    {/* Main dashboard card */}
                                    <div className="rounded-3xl bg-white/90 backdrop-blur-xl shadow-2xl shadow-royal-500/10 border border-slate-200/50 p-6 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                                        <div className="flex items-center gap-3 mb-5">
                                            <div className="h-3 w-3 rounded-full bg-red-400" />
                                            <div className="h-3 w-3 rounded-full bg-amber-400" />
                                            <div className="h-3 w-3 rounded-full bg-emerald-400" />
                                        </div>
                                        <div className="space-y-4">
                                            <div className="grid grid-cols-2 gap-3">
                                                <div className="rounded-2xl bg-gradient-to-br from-royal-500 to-royal-700 p-4 text-white">
                                                    <p className="text-xs opacity-80">Total Pemasukan</p>
                                                    <p className="text-xl font-bold mt-1">Rp 24.5 Jt</p>
                                                </div>
                                                <div className="rounded-2xl bg-gradient-to-br from-peach-400 to-peach-600 p-4 text-white">
                                                    <p className="text-xs opacity-80">Saldo</p>
                                                    <p className="text-xl font-bold mt-1">Rp 4.2 Jt</p>
                                                </div>
                                            </div>
                                            <div className="rounded-2xl bg-slate-50 p-4">
                                                <p className="text-xs text-slate-500 mb-3">Grafik Pemasukan Bulanan</p>
                                                <div className="flex items-end gap-1.5 h-20">
                                                    {[60,75,45,80,65,90,70,85,55,95,80,88].map((h, i) => (
                                                        <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-royal-500 to-royal-400 transition-all duration-500 hover:from-royal-600 hover:to-royal-500"
                                                             style={{ height: `${h}%` }} />
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="flex items-center justify-between rounded-xl bg-emerald-50 p-3 border border-emerald-100">
                                                <div className="flex items-center gap-2">
                                                    <CheckCircle className="h-5 w-5 text-emerald-500" />
                                                    <span className="text-sm font-medium text-emerald-700">18 dari 20 rumah lunas</span>
                                                </div>
                                                <span className="text-sm font-bold text-emerald-700">90%</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Floating mini-card */}
                                    <div className="absolute -bottom-6 -left-8 rounded-2xl bg-white shadow-xl border border-slate-100 p-4 transform -rotate-6 hover:rotate-0 transition-transform duration-500">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600">
                                                <CreditCard className="h-5 w-5 text-white" />
                                            </div>
                                            <div>
                                                <p className="text-xs text-slate-500">Pembayaran Baru</p>
                                                <p className="text-sm font-bold text-slate-800">Rp 115.000</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Stats bar */}
                <section className="border-y border-slate-200 bg-white">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            {[
                                { value: '20', label: 'Unit Rumah', icon: Building2 },
                                { value: '17', label: 'Warga Aktif', icon: Users },
                                { value: '99%', label: 'Koleksi Tepat Waktu', icon: Clock },
                                { value: '24/7', label: 'Akses Dashboard', icon: BarChart3 },
                            ].map((stat, i) => (
                                <div key={i} className="text-center">
                                    <stat.icon className="h-6 w-6 text-royal-500 mx-auto mb-2" />
                                    <p className="text-3xl font-extrabold text-slate-800 font-display">{stat.value}</p>
                                    <p className="text-sm text-slate-500 mt-1">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section id="features" className="py-20 sm:py-28 bg-slate-50">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <p className="text-sm font-semibold text-royal-600 uppercase tracking-wider mb-3">Fitur Unggulan</p>
                            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display">
                                Semua yang Anda Butuhkan untuk{' '}
                                <span className="bg-gradient-to-r from-royal-600 to-peach-500 bg-clip-text text-transparent">
                                    Mengelola RT
                                </span>
                            </h2>
                            <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
                                Dari pencatatan iuran hingga laporan keuangan, WargaKu menyediakan semua fitur yang dibutuhkan
                                pengelola perumahan modern.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {[
                                {
                                    icon: Home,
                                    title: 'Manajemen Rumah',
                                    desc: 'Kelola 20 unit rumah dengan status hunian real-time, riwayat penghuni, dan tracking blok perumahan.',
                                    color: 'from-royal-500 to-royal-700',
                                },
                                {
                                    icon: Users,
                                    title: 'Data Penghuni',
                                    desc: 'Pencatatan lengkap data warga tetap dan kontrak, termasuk dokumen KTP dan riwayat hunian.',
                                    color: 'from-sky-500 to-sky-700',
                                },
                                {
                                    icon: Receipt,
                                    title: 'Tagihan Otomatis',
                                    desc: 'Generate tagihan satpam & kebersihan otomatis setiap bulan sesuai status hunian rumah.',
                                    color: 'from-peach-400 to-peach-600',
                                },
                                {
                                    icon: CreditCard,
                                    title: 'Pembayaran Fleksibel',
                                    desc: 'Bayar per bulan atau setahun sekaligus. Setiap pembayaran tercatat dan bisa diaudit.',
                                    color: 'from-emerald-500 to-emerald-700',
                                },
                                {
                                    icon: BarChart3,
                                    title: 'Laporan Keuangan',
                                    desc: 'Dashboard analitik dengan grafik pemasukan, pengeluaran, dan saldo per bulan.',
                                    color: 'from-violet-500 to-violet-700',
                                },
                                {
                                    icon: FileText,
                                    title: 'Riwayat Lengkap',
                                    desc: 'Semua data tersimpan rapi: riwayat penghuni, pembayaran, tagihan, dan pengeluaran.',
                                    color: 'from-amber-500 to-amber-700',
                                },
                            ].map((feature, i) => (
                                <div
                                    key={i}
                                    className="group relative rounded-2xl bg-white p-6 shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-royal-500/5 hover:-translate-y-1 transition-all duration-300"
                                >
                                    <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${feature.color} shadow-lg mb-4`}>
                                        <feature.icon className="h-6 w-6 text-white" />
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-800 mb-2">{feature.title}</h3>
                                    <p className="text-sm text-slate-500 leading-relaxed">{feature.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* How it Works */}
                <section className="py-20 sm:py-28 bg-white">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <p className="text-sm font-semibold text-peach-500 uppercase tracking-wider mb-3">Cara Kerja</p>
                            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display">
                                Tiga Langkah Sederhana
                            </h2>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                { step: '01', title: 'Admin Kelola Data', desc: 'Admin mendaftarkan rumah, penghuni, dan mengatur occupancy. Sistem siap digunakan.' },
                                { step: '02', title: 'Tagihan Otomatis', desc: 'Setiap bulan, tagihan iuran digenerate otomatis sesuai aturan bisnis perumahan.' },
                                { step: '03', title: 'Bayar & Laporan', desc: 'Warga bayar iuran, admin catat pembayaran, dan laporan keuangan tersedia real-time.' },
                            ].map((item, i) => (
                                <div key={i} className="text-center">
                                    <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-royal-100 to-royal-200 mb-5">
                                        <span className="text-2xl font-extrabold text-royal-600 font-display">{item.step}</span>
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-800 mb-2">{item.title}</h3>
                                    <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-20 sm:py-28">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-royal-700 via-royal-600 to-royal-500 p-10 sm:p-16 shadow-2xl shadow-royal-500/25">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-peach-400/20 to-peach-500/10 rounded-full blur-3xl" />
                            <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-royal-400/30 to-transparent rounded-full blur-2xl" />

                            <div className="relative text-center space-y-6">
                                <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
                                    Siap Mengelola Perumahan Anda?
                                </h2>
                                <p className="text-lg text-royal-100 max-w-2xl mx-auto">
                                    Bergabung dengan WargaKu dan rasakan kemudahan administrasi perumahan modern.
                                    Transparan, efisien, dan profesional.
                                </p>
                                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                    <Link
                                        href="/login"
                                        className="inline-flex items-center gap-2 rounded-2xl bg-white px-8 py-4 text-base font-bold text-royal-700 shadow-xl hover:bg-royal-50 transition-all duration-300 hover:-translate-y-0.5"
                                    >
                                        Login Sekarang
                                        <ChevronRight className="h-5 w-5" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="bg-slate-900 text-slate-300">
                    {/* Main Footer */}
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                            {/* Company Info */}
                            <div className="lg:col-span-1 space-y-5">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-royal-500 to-royal-600 shadow-lg shadow-royal-500/20">
                                        <Shield className="h-5 w-5 text-white" />
                                    </div>
                                    <span className="text-xl font-bold text-white font-display">WargaKu</span>
                                </div>
                                <p className="text-sm text-slate-400 leading-relaxed">
                                    Platform administrasi perumahan modern untuk pengelolaan iuran, data warga,
                                    dan laporan keuangan yang transparan dan efisien.
                                </p>
                                <div className="flex items-center gap-3">
                                    <a href="#" className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 hover:bg-royal-600 transition-colors">
                                        <Globe className="h-4 w-4" />
                                    </a>
                                    <a href="#" className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 hover:bg-royal-600 transition-colors">
                                        <Camera className="h-4 w-4" />
                                    </a>
                                    <a href="#" className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 hover:bg-royal-600 transition-colors">
                                        <Mail className="h-4 w-4" />
                                    </a>
                                </div>
                            </div>

                            {/* Quick Links */}
                            <div className="space-y-4">
                                <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Menu</h4>
                                <ul className="space-y-2.5">
                                    <li><a href="#features" className="text-sm text-slate-400 hover:text-royal-400 transition-colors">Fitur</a></li>
                                    <li><a href="#" className="text-sm text-slate-400 hover:text-royal-400 transition-colors">Tentang Kami</a></li>
                                    <li><a href="#" className="text-sm text-slate-400 hover:text-royal-400 transition-colors">Kebijakan Privasi</a></li>
                                    <li><a href="#" className="text-sm text-slate-400 hover:text-royal-400 transition-colors">Syarat & Ketentuan</a></li>
                                    <li><Link href="/login" className="text-sm text-slate-400 hover:text-royal-400 transition-colors">Login Admin</Link></li>
                                </ul>
                            </div>

                            {/* Contact Info */}
                            <div className="space-y-4">
                                <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Hubungi Kami</h4>
                                <ul className="space-y-3">
                                    <li className="flex items-start gap-3">
                                        <MapPin className="h-4 w-4 text-royal-400 mt-0.5 flex-shrink-0" />
                                        <span className="text-sm text-slate-400">Jl. Dummy testing no 45</span>
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <Phone className="h-4 w-4 text-royal-400 flex-shrink-0" />
                                        <span className="text-sm text-slate-400">(031) 567-8901</span>
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <Mail className="h-4 w-4 text-royal-400 flex-shrink-0" />
                                        <span className="text-sm text-slate-400">info@wargaku.id</span>
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <Clock className="h-4 w-4 text-royal-400 flex-shrink-0" />
                                        <span className="text-sm text-slate-400">Senin - Jumat, 08.00 - 17.00 WIB</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Google Maps Embed */}
                            <div className="space-y-4">
                                <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Lokasi Kami</h4>
                                <div className="rounded-xl overflow-hidden border border-slate-700">
                                    <iframe
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63377.45765498948!2d112.69763839454482!3d-7.275928837808498!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7fbf8381ac47f%3A0x3027a76e352be40!2sSurabaya%2C%20Kota%20SBY%2C%20Jawa%20Timur!5e0!3m2!1sid!2sid!4v1711700000000!5m2!1sid!2sid"
                                        width="100%"
                                        height="180"
                                        style={{ border: 0 }}
                                        allowFullScreen=""
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        title="Lokasi WargaKu - Surabaya"
                                        className="w-full"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Bar */}
                    <div className="border-t border-slate-800">
                        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5">
                            <p className="text-xs text-slate-500 text-center sm:text-left">
                                © {new Date().getFullYear()} WargaKu. Sistem Administrasi Perumahan Modern. All rights reserved.
                            </p>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
