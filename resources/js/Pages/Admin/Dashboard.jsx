import { Head } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';
import StatCard from '../../Components/StatCard';
import { formatRupiah, getMonthName } from '../../Utils/helpers';
import {
    Home, Users, Receipt, CreditCard, TrendingDown, TrendingUp,
    Wallet, AlertTriangle
} from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    AreaChart, Area, Legend
} from 'recharts';

export default function Dashboard({ stats, yearlyData }) {
    const chartData = yearlyData?.monthly?.map(m => ({
        name: getMonthName(m.month).substring(0, 3),
        pemasukan: m.total_income,
        pengeluaran: m.total_expense,
        saldo: m.balance,
    })) || [];

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload?.length) {
            return (
                <div className="rounded-xl bg-white p-3 shadow-xl border border-slate-100">
                    <p className="text-sm font-semibold text-slate-700 mb-2">{label}</p>
                    {payload.map((entry, index) => (
                        <p key={index} className="text-xs" style={{ color: entry.color }}>
                            {entry.name}: {formatRupiah(entry.value)}
                        </p>
                    ))}
                </div>
            );
        }
        return null;
    };

    return (
        <AdminLayout title="Dashboard">
            <Head title="Admin Dashboard" />

            <div className="space-y-6">
                {/* Summary Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <StatCard
                        title="Total Rumah"
                        value={stats.houses?.total || 0}
                        subtitle={`${stats.houses?.occupied || 0} dihuni, ${stats.houses?.vacant || 0} kosong`}
                        icon={Home}
                        color="royal"
                    />
                    <StatCard
                        title="Warga Aktif"
                        value={stats.residents?.active || 0}
                        subtitle={`${stats.residents?.permanent || 0} tetap, ${stats.residents?.contract || 0} kontrak`}
                        icon={Users}
                        color="sky"
                    />
                    <StatCard
                        title={`Pemasukan ${getMonthName(new Date().getMonth() + 1)}`}
                        value={formatRupiah(stats.current_month?.total_income)}
                        icon={TrendingUp}
                        color="emerald"
                    />
                    <StatCard
                        title={`Pengeluaran ${getMonthName(new Date().getMonth() + 1)}`}
                        value={formatRupiah(stats.current_month?.total_expense)}
                        icon={TrendingDown}
                        color="red"
                    />
                </div>

                {/* Balance & Billing */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <div className="card-premium">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-royal-500 to-royal-700">
                                <Wallet className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <p className="text-sm text-slate-500">Saldo Kas RT</p>
                                <p className="text-2xl font-bold text-slate-800">{formatRupiah(stats.total_accumulated_balance)}</p>
                            </div>
                        </div>
                        <div className="rounded-xl bg-gradient-to-r from-royal-50 to-peach-50 p-4">
                            <p className="text-xs text-slate-500 mb-2">Bulan Ini</p>
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-slate-600">Saldo Bulanan</span>
                                <span className={`text-sm font-bold ${stats.current_month?.balance >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                                    {formatRupiah(stats.current_month?.balance)}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="card-premium">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700">
                                <Receipt className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <p className="text-sm text-slate-500">Status Tagihan Bulan Ini</p>
                                <p className="text-lg font-bold text-slate-800">
                                    {stats.billing?.collection_rate}% Koleksi
                                </p>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Lunas</span>
                                <span className="font-semibold text-emerald-600">{stats.billing?.paid || 0}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Belum Lunas</span>
                                <span className="font-semibold text-red-500">{stats.billing?.unpaid || 0}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Sebagian</span>
                                <span className="font-semibold text-amber-500">{stats.billing?.partial || 0}</span>
                            </div>
                            <div className="h-2 rounded-full bg-slate-100 mt-3">
                                <div
                                    className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-500 transition-all duration-500"
                                    style={{ width: `${stats.billing?.collection_rate || 0}%` }}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="card-premium">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-amber-600">
                                <AlertTriangle className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <p className="text-sm text-slate-500">Tunggakan</p>
                                <p className="text-lg font-bold text-red-600">{formatRupiah(stats.billing?.total_outstanding)}</p>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Total Tagihan</span>
                                <span className="font-medium">{formatRupiah(stats.billing?.total_billed)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Terkumpul</span>
                                <span className="font-medium text-emerald-600">{formatRupiah(stats.billing?.total_collected)}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="card-premium">
                        <h3 className="text-base font-semibold text-slate-800 mb-4">
                            Pemasukan vs Pengeluaran {yearlyData?.year}
                        </h3>
                        <div className="h-72">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={chartData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                                    <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#94a3b8' }} />
                                    <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} tickFormatter={v => `${(v / 1000000).toFixed(1)}Jt`} />
                                    <Tooltip content={<CustomTooltip />} />
                                    <Legend />
                                    <Bar dataKey="pemasukan" name="Pemasukan" fill="#2541eb" radius={[4, 4, 0, 0]} />
                                    <Bar dataKey="pengeluaran" name="Pengeluaran" fill="#ff9148" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="card-premium">
                        <h3 className="text-base font-semibold text-slate-800 mb-4">
                            Saldo Bulanan {yearlyData?.year}
                        </h3>
                        <div className="h-72">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={chartData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                                    <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#94a3b8' }} />
                                    <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} tickFormatter={v => `${(v / 1000000).toFixed(1)}Jt`} />
                                    <Tooltip content={<CustomTooltip />} />
                                    <defs>
                                        <linearGradient id="colorSaldo" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#2541eb" stopOpacity={0.2} />
                                            <stop offset="95%" stopColor="#2541eb" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <Area type="monotone" dataKey="saldo" name="Saldo" stroke="#2541eb" fill="url(#colorSaldo)" strokeWidth={2} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
