import { Head, useForm, Link, router } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { formatRupiah, getMonthName, billTypeLabel } from '../../../Utils/helpers';
import { ArrowLeft, Save, CreditCard } from 'lucide-react';
import { useState, useEffect, useMemo } from 'react';

export default function Create({ residents, unpaidBills, selectedResidentId }) {
    const { data, setData, post, processing, errors } = useForm({
        resident_id: selectedResidentId || '',
        bill_ids: [],
        total_amount: 0,
        payment_date: new Date().toISOString().split('T')[0],
        payment_method: 'cash',
        proof_file: null,
        notes: '',
    });

    const [currentBills, setCurrentBills] = useState(unpaidBills || []);

    // When resident changes, fetch their unpaid bills
    function handleResidentChange(residentId) {
        setData(prev => ({ ...prev, resident_id: residentId, bill_ids: [], total_amount: 0 }));
        if (residentId) {
            router.get('/admin/payments/create', { resident_id: residentId }, {
                preserveState: true,
                preserveScroll: true,
                replace: true,
                only: ['unpaidBills'],
                onSuccess: (page) => {
                    setCurrentBills(page.props.unpaidBills || []);
                },
            });
        } else {
            setCurrentBills([]);
        }
    }

    function toggleBill(billId, amount) {
        const newIds = data.bill_ids.includes(billId)
            ? data.bill_ids.filter(id => id !== billId)
            : [...data.bill_ids, billId];

        const newTotal = currentBills
            .filter(b => newIds.includes(b.id))
            .reduce((sum, b) => sum + (b.amount - b.paid_amount), 0);

        setData(prev => ({ ...prev, bill_ids: newIds, total_amount: newTotal }));
    }

    function selectAll() {
        const allIds = currentBills.map(b => b.id);
        const total = currentBills.reduce((sum, b) => sum + (b.amount - b.paid_amount), 0);
        setData(prev => ({ ...prev, bill_ids: allIds, total_amount: total }));
    }

    function handleSubmit(e) {
        e.preventDefault();
        post('/admin/payments', { forceFormData: true });
    }

    return (
        <AdminLayout title="Catat Pembayaran">
            <Head title="Catat Pembayaran" />

            <div className="max-w-4xl mx-auto space-y-4">
                <Link href="/admin/payments" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-royal-600 transition">
                    <ArrowLeft className="h-4 w-4" /> Kembali
                </Link>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="card space-y-5">
                        <h3 className="text-lg font-semibold text-slate-800 border-b border-slate-100 pb-3">
                            Informasi Pembayaran
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-slate-700 mb-1">Pilih Penghuni *</label>
                                <select value={data.resident_id} onChange={e => handleResidentChange(e.target.value)} className="input-field">
                                    <option value="">-- Pilih Penghuni --</option>
                                    {residents?.map(r => (
                                        <option key={r.id} value={r.id}>{r.full_name}</option>
                                    ))}
                                </select>
                                {errors.resident_id && <p className="text-xs text-red-500 mt-1">{errors.resident_id}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Tanggal Pembayaran *</label>
                                <input type="date" value={data.payment_date} onChange={e => setData('payment_date', e.target.value)} className="input-field" />
                                {errors.payment_date && <p className="text-xs text-red-500 mt-1">{errors.payment_date}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Metode Pembayaran *</label>
                                <select value={data.payment_method} onChange={e => setData('payment_method', e.target.value)} className="input-field">
                                    <option value="cash">Tunai</option>
                                    <option value="transfer">Transfer</option>
                                    <option value="other">Lainnya</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Bukti Pembayaran</label>
                                <input type="file" accept="image/*,.pdf" onChange={e => setData('proof_file', e.target.files[0])} className="input-field file:mr-3 file:rounded-lg file:border-0 file:bg-royal-50 file:px-3 file:py-1 file:text-sm file:font-medium file:text-royal-600" />
                                {errors.proof_file && <p className="text-xs text-red-500 mt-1">{errors.proof_file}</p>}
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-slate-700 mb-1">Keterangan <span className="text-slate-400 font-normal">(tujuan pembayaran)</span></label>
                                <textarea value={data.notes} onChange={e => setData('notes', e.target.value)} rows={2} className="input-field" placeholder="Contoh: Pembayaran iuran bulan Januari-Maret 2026" />
                                {errors.notes && <p className="text-xs text-red-500 mt-1">{errors.notes}</p>}
                            </div>
                        </div>
                    </div>

                    {/* Bills Selection */}
                    {data.resident_id && (
                        <div className="card space-y-4">
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg font-semibold text-slate-800">Pilih Tagihan</h3>
                                {currentBills.length > 0 && (
                                    <button type="button" onClick={selectAll} className="text-sm text-royal-600 hover:underline">
                                        Pilih Semua
                                    </button>
                                )}
                            </div>
                            {errors.bill_ids && <p className="text-xs text-red-500">{errors.bill_ids}</p>}

                            {currentBills.length > 0 ? (
                                <div className="space-y-2">
                                    {currentBills.map(bill => {
                                        const remaining = bill.amount - bill.paid_amount;
                                        const checked = data.bill_ids.includes(bill.id);
                                        return (
                                            <label key={bill.id} className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition ${checked ? 'border-royal-300 bg-royal-50' : 'border-slate-200 hover:bg-slate-50'}`}>
                                                <input type="checkbox" checked={checked} onChange={() => toggleBill(bill.id, remaining)} className="h-4 w-4 rounded border-slate-300 text-royal-600 focus:ring-royal-500" />
                                                <div className="flex-1">
                                                    <p className="text-sm font-medium text-slate-700">
                                                        {billTypeLabel(bill.bill_type)} - {getMonthName(bill.bill_month)} {bill.bill_year}
                                                    </p>
                                                    <p className="text-xs text-slate-400">
                                                        Rumah {bill.house?.block}-{bill.house?.house_number}
                                                    </p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-sm font-semibold text-slate-800">{formatRupiah(remaining)}</p>
                                                    {bill.paid_amount > 0 && (
                                                        <p className="text-xs text-emerald-500">Sudah bayar {formatRupiah(bill.paid_amount)}</p>
                                                    )}
                                                </div>
                                            </label>
                                        );
                                    })}
                                </div>
                            ) : (
                                <p className="text-sm text-slate-400 italic text-center py-4">Tidak ada tagihan belum lunas.</p>
                            )}
                        </div>
                    )}

                    {/* Total & Submit */}
                    <div className="card-premium">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-lg font-semibold text-slate-800">Total Pembayaran</span>
                            <span className="text-2xl font-bold text-royal-700">{formatRupiah(data.total_amount)}</span>
                        </div>
                        {errors.total_amount && <p className="text-xs text-red-500 mb-3">{errors.total_amount}</p>}
                        <div className="flex justify-end gap-3">
                            <Link href="/admin/payments" className="btn-secondary">Batal</Link>
                            <button type="submit" disabled={processing || data.bill_ids.length === 0} className="btn-primary flex items-center gap-2">
                                <CreditCard className="h-4 w-4" />
                                {processing ? 'Memproses...' : 'Simpan Pembayaran'}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
