import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import Pagination from '../../../Components/Pagination';
import Badge from '../../../Components/Badge';
import EmptyState from '../../../Components/EmptyState';
import { formatRupiah, formatDate, paymentMethodLabel } from '../../../Utils/helpers';
import { CreditCard, Plus, Eye, Search, Filter } from 'lucide-react';
import { useState } from 'react';

export default function Index({ payments, filters }) {
    const [search, setSearch] = useState(filters?.search || '');
    const [method, setMethod] = useState(filters?.method || '');

    function handleFilter(e) {
        e.preventDefault();
        router.get('/admin/payments', { search, method }, { preserveState: true, replace: true });
    }

    function handleReset() {
        setSearch('');
        setMethod('');
        router.get('/admin/payments', {}, { preserveState: true, replace: true });
    }

    return (
        <AdminLayout title="Pembayaran">
            <Head title="Pembayaran" />

            <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <p className="text-sm text-slate-500">Riwayat pembayaran iuran warga</p>
                    <Link href="/admin/payments/create" className="btn-primary inline-flex items-center gap-2 w-fit">
                        <Plus className="h-4 w-4" /> Catat Pembayaran
                    </Link>
                </div>

                <div className="card">
                    <form onSubmit={handleFilter} className="flex flex-col md:flex-row gap-3">
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari nama penghuni..." className="input-field pl-10" />
                        </div>
                        <select value={method} onChange={e => setMethod(e.target.value)} className="input-field md:w-40">
                            <option value="">Semua Metode</option>
                            <option value="cash">Tunai</option>
                            <option value="transfer">Transfer</option>
                            <option value="other">Lainnya</option>
                        </select>
                        <button type="submit" className="btn-primary flex items-center gap-2"><Filter className="h-4 w-4" />Filter</button>
                        <button type="button" onClick={handleReset} className="btn-secondary">Reset</button>
                    </form>
                </div>

                {payments?.data?.length > 0 ? (
                    <div className="card overflow-hidden !p-0">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-50 border-b border-slate-200">
                                    <tr>
                                        <th className="px-4 py-3 font-semibold text-slate-600">Tanggal</th>
                                        <th className="px-4 py-3 font-semibold text-slate-600">Penghuni</th>
                                        <th className="px-4 py-3 font-semibold text-slate-600 text-right">Total</th>
                                        <th className="px-4 py-3 font-semibold text-slate-600">Metode</th>
                                        <th className="px-4 py-3 font-semibold text-slate-600">Keterangan</th>
                                        <th className="px-4 py-3 font-semibold text-slate-600">Dicatat Oleh</th>
                                        <th className="px-4 py-3 font-semibold text-slate-600 text-center">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {payments.data.map(p => (
                                        <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                                            <td className="px-4 py-3 text-slate-700">{formatDate(p.payment_date)}</td>
                                            <td className="px-4 py-3 font-medium text-slate-800">{p.resident?.full_name}</td>
                                            <td className="px-4 py-3 text-right font-semibold text-emerald-600">{formatRupiah(p.total_amount)}</td>
                                            <td className="px-4 py-3">
                                                <Badge color={p.payment_method === 'cash' ? 'info' : p.payment_method === 'transfer' ? 'royal' : 'neutral'}>
                                                    {paymentMethodLabel(p.payment_method)}
                                                </Badge>
                                            </td>
                                            <td className="px-4 py-3 text-slate-500 text-sm max-w-[200px] truncate" title={p.notes || ''}>{p.notes || '-'}</td>
                                            <td className="px-4 py-3 text-slate-500 text-sm">{p.recorder?.name || '-'}</td>
                                            <td className="px-4 py-3 text-center">
                                                <Link href={`/admin/payments/${p.id}`} className="p-1.5 rounded-lg hover:bg-royal-50 text-royal-600 inline-flex">
                                                    <Eye className="h-4 w-4" />
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        {payments.last_page > 1 && (
                            <div className="border-t border-slate-100 px-4 py-3">
                                <Pagination links={payments} />
                            </div>
                        )}
                    </div>
                ) : (
                    <EmptyState icon={CreditCard} title="Belum ada pembayaran" description="Catat pembayaran iuran warga." action={<Link href="/admin/payments/create" className="btn-primary">Catat Pembayaran</Link>} />
                )}
            </div>
        </AdminLayout>
    );
}
