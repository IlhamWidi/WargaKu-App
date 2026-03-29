import { Head, router } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { formatRupiah, getMonthName } from '../../../Utils/helpers';
import { BarChart3, TrendingUp, TrendingDown, Wallet, Calendar } from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend, AreaChart, Area,
} from 'recharts';
import { useState } from 'react';

const PIE_COLORS = ['#2541eb', '#ff9148', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

export default function Index({ yearly, monthlyDetail, expenseBreakdown, billingStatus, currentYear }) {
    const [year, setYear] = useState(currentYear || new Date().getFullYear());

    function handleYearChange(e) {
        const y = e.target.value;
        setYear(y);
        router.get('/admin/reports', { year: y }, { preserveState: true, replace: true });
    }

    const monthlyChart = yearly?.monthly?.map(m => ({
        name: getMonthName(m.month).substring(0, 3),
        pemasukan: m.total_income,
        pengeluaran: m.total_expense,
        saldo: m.balance,
    })) || [];

    const expensePie = expenseBreakdown?.map(e => ({
        name: e.label || e.category,
        value: e.total,
    })) || [];

    const billingPie = billingStatus ? [
        { name: 'Lunas', value: billingStatus.paid || 0, color: '#10b981' },
        { name: 'Belum Bayar', value: billingStatus.unpaid || 0, color: '#ef4444' },
        { name: 'Sebagian', value: billingStatus.partial || 0, color: '#f59e0b' },
    ] : [];

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload?.length) {
            return (
                <div className="rounded-xl bg-white p-3 shadow-xl border border-slate-100">
                    <p className="text-sm font-semibold text-slate-700 mb-2">{label}</p>
                    {payload.map((entry, i) => (
                        <p key={i} className="text-xs" style={{ color: entry.color }}>
                            {entry.name}: {formatRupiah(entry.value)}
                        </p>
                    ))}
                </div>
            );
        }
        return null;
    };

    return (
        <AdminLayout title="Laporan Keuangan">
            <Head title="Laporan Keuangan" />

            <div className="space-y-6">
                {/* Year Filter */}
                <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-500">Laporan keuangan RT</p>
                    <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-slate-400" />
                        <select value={year} onChange={handleYearChange} className="input-field w-28">
                            {Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - 2 + i).map(y => <option key={y} value={y}>{y}</option>)}
                        </select>
                    </div>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="card-premium text-center">
                        <TrendingUp className="h-8 w-8 text-emerald-500 mx-auto mb-2" />
                        <p className="text-sm text-slate-500">Total Pemasukan</p>
                        <p className="text-2xl font-bold text-emerald-600">{formatRupiah(yearly?.total_income)}</p>
                    </div>
                    <div className="card-premium text-center">
                        <TrendingDown className="h-8 w-8 text-red-500 mx-auto mb-2" />
                        <p className="text-sm text-slate-500">Total Pengeluaran</p>
                        <p className="text-2xl font-bold text-red-500">{formatRupiah(yearly?.total_expense)}</p>
                    </div>
                    <div className="card-premium text-center">
                        <Wallet className="h-8 w-8 text-royal-500 mx-auto mb-2" />
                        <p className="text-sm text-slate-500">Saldo Tahun Ini</p>
                        <p className={`text-2xl font-bold ${yearly?.total_balance >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                            {formatRupiah(yearly?.total_balance)}
                        </p>
                    </div>
                </div>

                {/* Charts Row */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Income vs Expense Bar Chart */}
                    <div className="card-premium">
                        <h3 className="text-base font-semibold text-slate-800 mb-4">Pemasukan vs Pengeluaran</h3>
                        <div className="h-72">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={monthlyChart}>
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

                    {/* Balance Area Chart */}
                    <div className="card-premium">
                        <h3 className="text-base font-semibold text-slate-800 mb-4">Tren Saldo Bulanan</h3>
                        <div className="h-72">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={monthlyChart}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                                    <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#94a3b8' }} />
                                    <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} tickFormatter={v => `${(v / 1000000).toFixed(1)}Jt`} />
                                    <Tooltip content={<CustomTooltip />} />
                                    <defs>
                                        <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#2541eb" stopOpacity={0.2} />
                                            <stop offset="95%" stopColor="#2541eb" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <Area type="monotone" dataKey="saldo" name="Saldo" stroke="#2541eb" fill="url(#colorBalance)" strokeWidth={2} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* Pie Charts Row */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Expense Breakdown */}
                    <div className="card-premium">
                        <h3 className="text-base font-semibold text-slate-800 mb-4">Komposisi Pengeluaran</h3>
                        <div className="h-72">
                            {expensePie.length > 0 ? (
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie data={expensePie} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}>
                                            {expensePie.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                                        </Pie>
                                        <Tooltip formatter={v => formatRupiah(v)} />
                                    </PieChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="h-full flex items-center justify-center text-sm text-slate-400">Belum ada data</div>
                            )}
                        </div>
                    </div>

                    {/* Billing Status */}
                    <div className="card-premium">
                        <h3 className="text-base font-semibold text-slate-800 mb-4">Status Tagihan Tahun Ini</h3>
                        <div className="h-72">
                            {billingPie.some(b => b.value > 0) ? (
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie data={billingPie} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label={({ name, value }) => `${name}: ${value}`}>
                                            {billingPie.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                                        </Pie>
                                        <Legend />
                                        <Tooltip />
                                    </PieChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="h-full flex items-center justify-center text-sm text-slate-400">Belum ada data</div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Monthly Detail Table */}
                {monthlyDetail?.length > 0 && (
                    <div className="card overflow-hidden !p-0">
                        <div className="px-4 py-3 border-b border-slate-200 bg-slate-50">
                            <h3 className="text-base font-semibold text-slate-800">Rincian Per Bulan</h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead className="bg-slate-50 border-b border-slate-200">
                                    <tr>
                                        <th className="px-4 py-3 text-left font-semibold text-slate-600">Bulan</th>
                                        <th className="px-4 py-3 text-right font-semibold text-slate-600">Pemasukan</th>
                                        <th className="px-4 py-3 text-right font-semibold text-slate-600">Pengeluaran</th>
                                        <th className="px-4 py-3 text-right font-semibold text-slate-600">Saldo</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {monthlyDetail.map((m, i) => (
                                        <tr key={i} className="hover:bg-slate-50/50">
                                            <td className="px-4 py-3 text-slate-700">{getMonthName(m.month)}</td>
                                            <td className="px-4 py-3 text-right text-emerald-600 font-medium">{formatRupiah(m.total_income)}</td>
                                            <td className="px-4 py-3 text-right text-red-500 font-medium">{formatRupiah(m.total_expense)}</td>
                                            <td className={`px-4 py-3 text-right font-bold ${m.balance >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                                                {formatRupiah(m.balance)}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                                <tfoot className="bg-slate-50 border-t-2 border-slate-200">
                                    <tr>
                                        <td className="px-4 py-3 font-bold text-slate-800">TOTAL</td>
                                        <td className="px-4 py-3 text-right font-bold text-emerald-600">{formatRupiah(yearly?.total_income)}</td>
                                        <td className="px-4 py-3 text-right font-bold text-red-500">{formatRupiah(yearly?.total_expense)}</td>
                                        <td className={`px-4 py-3 text-right font-bold ${yearly?.total_balance >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                                            {formatRupiah(yearly?.total_balance)}
                                        </td>
                                    </tr>
                                </tfoot>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}
