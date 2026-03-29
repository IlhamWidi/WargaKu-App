import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import {
    LayoutDashboard, Users, Home, Receipt, CreditCard, TrendingDown,
    BarChart3, LogOut, ChevronDown, Menu, X, KeyRound, Shield
} from 'lucide-react';
import FlashMessage from '../Components/FlashMessage';

const navigation = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Penghuni', href: '/admin/residents', icon: Users },
    { name: 'Rumah', href: '/admin/houses', icon: Home },
    { name: 'Tagihan', href: '/admin/bills', icon: Receipt },
    { name: 'Pembayaran', href: '/admin/payments', icon: CreditCard },
    { name: 'Pengeluaran', href: '/admin/expenses', icon: TrendingDown },
    { name: 'Laporan', href: '/admin/reports', icon: BarChart3 },
];

export default function AdminLayout({ children, title }) {
    const { auth } = usePage().props;
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [userMenuOpen, setUserMenuOpen] = useState(false);

    const currentPath = window.location.pathname;

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Mobile sidebar overlay */}
            {sidebarOpen && (
                <div className="fixed inset-0 z-40 lg:hidden" onClick={() => setSidebarOpen(false)}>
                    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm" />
                </div>
            )}

            {/* Sidebar */}
            <aside className={`fixed top-0 left-0 z-50 h-full w-72 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex h-full flex-col bg-gradient-to-b from-royal-800 via-royal-900 to-royal-950 shadow-2xl">
                    {/* Logo */}
                    <div className="flex h-20 items-center justify-between px-6 border-b border-white/10">
                        <Link href="/admin/dashboard" className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-peach-400 to-peach-500 shadow-lg shadow-peach-500/30">
                                <Shield className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <h1 className="text-lg font-bold text-white font-display">WargaKu</h1>
                                <p className="text-[10px] text-royal-300 uppercase tracking-wider">Admin Panel</p>
                            </div>
                        </Link>
                        <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-white/70 hover:text-white">
                            <X className="h-5 w-5" />
                        </button>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-1">
                        {navigation.map((item) => {
                            const isActive = currentPath.startsWith(item.href);
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                                        isActive
                                            ? 'bg-white/15 text-white shadow-lg shadow-black/10 backdrop-blur-sm'
                                            : 'text-royal-200 hover:bg-white/10 hover:text-white'
                                    }`}
                                >
                                    <item.icon className={`h-5 w-5 ${isActive ? 'text-peach-400' : ''}`} />
                                    {item.name}
                                    {isActive && <div className="ml-auto h-2 w-2 rounded-full bg-peach-400" />}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* User section */}
                    <div className="border-t border-white/10 p-4">
                        <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-peach-400 to-peach-500 text-sm font-bold text-white">
                                {auth.user?.name?.charAt(0)}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-white truncate">{auth.user?.name}</p>
                                <p className="text-xs text-royal-300 capitalize">{auth.user?.role?.replace('_', ' ')}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main content */}
            <div className="lg:pl-72">
                {/* Top navbar */}
                <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/80 backdrop-blur-xl px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-4">
                        <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-slate-500 hover:text-slate-700">
                            <Menu className="h-6 w-6" />
                        </button>
                        <h2 className="text-lg font-semibold text-slate-800">{title}</h2>
                    </div>

                    <div className="relative">
                        <button
                            onClick={() => setUserMenuOpen(!userMenuOpen)}
                            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 transition-colors"
                        >
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-royal-500 to-royal-600 text-xs font-bold text-white">
                                {auth.user?.name?.charAt(0)}
                            </div>
                            <span className="hidden sm:block">{auth.user?.name}</span>
                            <ChevronDown className="h-4 w-4" />
                        </button>

                        {userMenuOpen && (
                            <>
                                <div className="fixed inset-0 z-10" onClick={() => setUserMenuOpen(false)} />
                                <div className="absolute right-0 z-20 mt-2 w-56 rounded-xl bg-white shadow-xl border border-slate-100 py-2">
                                    <Link
                                        href="/change-password"
                                        className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50"
                                    >
                                        <KeyRound className="h-4 w-4" />
                                        Ubah Password
                                    </Link>
                                    <hr className="my-1 border-slate-100" />
                                    <Link
                                        href="/logout"
                                        method="post"
                                        as="button"
                                        className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50"
                                    >
                                        <LogOut className="h-4 w-4" />
                                        Keluar
                                    </Link>
                                </div>
                            </>
                        )}
                    </div>
                </header>

                {/* Page content */}
                <main className="p-4 sm:p-6 lg:p-8">
                    <FlashMessage />
                    {children}
                </main>
            </div>
        </div>
    );
}
