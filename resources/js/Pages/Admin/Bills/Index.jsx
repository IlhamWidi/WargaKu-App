import { Head, Link, router, useForm } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import Pagination from '../../../Components/Pagination';
import Badge from '../../../Components/Badge';
import Modal from '../../../Components/Modal';
import EmptyState from '../../../Components/EmptyState';
import { formatRupiah, getMonthName, billTypeLabel, billStatusInfo } from '../../../Utils/helpers';
import { Receipt, Filter, Search, Eye, Zap, Calendar } from 'lucide-react';
import { useState } from 'react';

export default function Index({ bills, filters, years }) {
    const [month, setMonth] = useState(filters?.month || '');
    const [year, setYear] = useState(filters?.year || new Date().getFullYear());
    const [status, setStatus] = useState(filters?.status || '');
    const [type, setType] = useState(filters?.type || '');
    const [showGenerate, setShowGenerate] = useState(false);

    const genForm = useForm({
        month: new Date().getMonth() + 1,
        year: new Date().getFullYear(),
    });

    function handleFilter(e) {
        e.preventDefault();
        router.get('/admin/bills', { month, year, status, type }, { preserveState: true, replace: true });
    }

    function handleReset() {
        setMonth('');
        setYear(new Date().getFullYear());
        setStatus('');
        setType('');
        router.get('/admin/bills', {}, { preserveState: true, replace: true });
    }

    function handleGenerate(e) {
        e.preventDefault();
        genForm.post('/admin/bills/generate', { onSuccess: () => setShowGenerate(false) });
    }

    const months = Array.from({ length: 12 }, (_, i) => ({ value: i + 1, label: getMonthName(i + 1) }));

    return (
        <AdminLayout title="Tagihan">
            <Head title="Tagihan" />

            <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <p className="text-sm text-slate-500">Kelola tagihan iuran bulanan warga</p>
                    <button onClick={() => setShowGenerate(true)} className="btn-primary inline-flex items-center gap-2 w-fit">
                        <Zap className="h-4 w-4" /> Generate Tagihan
                    </button>
                </div>

                {/* Filter */}
                <div className="card">
                    <form onSubmit={handleFilter} className="flex flex-col md:flex-row gap-3">
                        <select value={month} onChange={e => setMonth(e.target.value)} className="input-field md:w-36">
                            <option value="">Semua Bulan</option>
                            {months.map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
                        </select>
                        <select value={year} onChange={e => setYear(e.target.value)} className="input-field md:w-28">
                            {(years || [new Date().getFullYear()]).map(y => <option key={y} value={y}>{y}</option>)}
                        </select>
                        <select value={type} onChange={e => setType(e.target.value)} className="input-field md:w-36">
                            <option value="">Semua Tipe</option>
                            <option value="security">Satpam</option>
                            <option value="cleaning">Kebersihan</option>
                        </select>
                        <select value={status} onChange={e => setStatus(e.target.value)} className="input-field md:w-36">
                            <option value="">Semua Status</option>
                            <option value="unpaid">Belum Bayar</option>
                            <option value="paid">Lunas</option>
                            <option value="partial">Sebagian</option>
                        </select>
                        <button type="submit" className="btn-primary flex items-center gap-2"><Filter className="h-4 w-4" />Filter</button>
                        <button type="button" onClick={handleReset} className="btn-secondary">Reset</button>
                    </form>
                </div>

                {/* Table */}
                {bills?.data?.length > 0 ? (
                    <div className="card overflow-hidden !p-0">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-50 border-b border-slate-200">
                                    <tr>
                                        <th className="px-4 py-3 font-semibold text-slate-600">Rumah</th>
                                        <th className="px-4 py-3 font-semibold text-slate-600">Penghuni</th>
                                        <th className="px-4 py-3 font-semibold text-slate-600">Periode</th>
                                        <th className="px-4 py-3 font-semibold text-slate-600">Tipe</th>
                                        <th className="px-4 py-3 font-semibold text-slate-600 text-right">Nominal</th>
                                        <th className="px-4 py-3 font-semibold text-slate-600 text-right">Terbayar</th>
                                        <th className="px-4 py-3 font-semibold text-slate-600 text-center">Status</th>
                                        <th className="px-4 py-3 font-semibold text-slate-600 text-center">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {bills.data.map(bill => {
                                        const si = billStatusInfo(bill.status);
                                        return (
                                            <tr key={bill.id} className="hover:bg-slate-50/50 transition-colors">
                                                <td className="px-4 py-3 font-medium text-slate-800">
                                                    {bill.house?.block}-{bill.house?.house_number}
                                                </td>
                                                <td className="px-4 py-3 text-slate-600">
                                                    {bill.resident?.full_name || <span className="text-slate-400 italic">-</span>}
                                                </td>
                                                <td className="px-4 py-3 text-slate-600">
                                                    {getMonthName(bill.bill_month)} {bill.bill_year}
                                                </td>
                                                <td className="px-4 py-3">{billTypeLabel(bill.bill_type)}</td>
                                                <td className="px-4 py-3 text-right text-slate-700">{formatRupiah(bill.amount)}</td>
                                                <td className="px-4 py-3 text-right text-slate-700">{formatRupiah(bill.paid_amount)}</td>
                                                <td className="px-4 py-3 text-center"><Badge color={si.color}>{si.label}</Badge></td>
                                                <td className="px-4 py-3 text-center">
                                                    <Link href={`/admin/bills/${bill.id}`} className="p-1.5 rounded-lg hover:bg-royal-50 text-royal-600 inline-flex">
                                                        <Eye className="h-4 w-4" />
                                                    </Link>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                        {bills.last_page > 1 && (
                            <div className="border-t border-slate-100 px-4 py-3">
                                <Pagination links={bills} />
                            </div>
                        )}
                    </div>
                ) : (
                    <EmptyState icon={Receipt} title="Belum ada tagihan" description="Generate tagihan untuk memulai penagihan iuran bulanan." action={<button onClick={() => setShowGenerate(true)} className="btn-primary">Generate Tagihan</button>} />
                )}

                {/* Generate Modal */}
                <Modal show={showGenerate} onClose={() => setShowGenerate(false)} title="Generate Tagihan Bulanan" size="md">
                    <form onSubmit={handleGenerate} className="space-y-4">
                        <p className="text-sm text-slate-500">
                            Generate tagihan iuran satpam (Rp100.000) dan kebersihan (Rp15.000) untuk semua rumah yang memenuhi syarat.
                        </p>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Bulan *</label>
                                <select value={genForm.data.month} onChange={e => genForm.setData('month', parseInt(e.target.value))} className="input-field">
                                    {months.map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Tahun *</label>
                                <input type="number" value={genForm.data.year} onChange={e => genForm.setData('year', parseInt(e.target.value))} className="input-field" min="2020" max="2030" />
                            </div>
                        </div>
                        <div className="rounded-xl bg-royal-50 p-3 text-sm text-royal-700">
                            <strong>Aturan:</strong> Rumah tetap selalu ditagih. Rumah kontrak hanya ditagih jika ada penghuni aktif.
                        </div>
                        <div className="flex justify-end gap-3 pt-3">
                            <button type="button" onClick={() => setShowGenerate(false)} className="btn-secondary">Batal</button>
                            <button type="submit" disabled={genForm.processing} className="btn-primary flex items-center gap-2">
                                <Zap className="h-4 w-4" /> {genForm.processing ? 'Generating...' : 'Generate'}
                            </button>
                        </div>
                    </form>
                </Modal>
            </div>
        </AdminLayout>
    );
}
