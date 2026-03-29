import { Head, useForm, Link } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { ArrowLeft, Save } from 'lucide-react';

const CATEGORIES = {
    security_salary: 'Gaji Satpam',
    electricity: 'Token Listrik',
    road_repair: 'Perbaikan Jalan',
    drainage_repair: 'Perbaikan Selokan',
    operational: 'Operasional',
    maintenance: 'Perawatan Fasilitas',
    other: 'Lain-lain',
};

export default function Edit({ expense }) {
    const { data, setData, post, processing, errors } = useForm({
        _method: 'PUT',
        title: expense.title || '',
        description: expense.description || '',
        amount: expense.amount || '',
        expense_date: expense.expense_date ? expense.expense_date.split('T')[0] : '',
        category: expense.category || 'other',
        expense_type: expense.expense_type || 'incidental',
        receipt_file: null,
        notes: expense.notes || '',
    });

    function handleSubmit(e) {
        e.preventDefault();
        post(`/admin/expenses/${expense.id}`, { forceFormData: true });
    }

    return (
        <AdminLayout title="Edit Pengeluaran">
            <Head title="Edit Pengeluaran" />

            <div className="max-w-2xl mx-auto space-y-4">
                <Link href="/admin/expenses" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-royal-600 transition">
                    <ArrowLeft className="h-4 w-4" /> Kembali
                </Link>

                <form onSubmit={handleSubmit} className="card space-y-5">
                    <h3 className="text-lg font-semibold text-slate-800 border-b border-slate-100 pb-3">Edit Pengeluaran</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-slate-700 mb-1">Judul *</label>
                            <input type="text" value={data.title} onChange={e => setData('title', e.target.value)} className="input-field" />
                            {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title}</p>}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Nominal *</label>
                            <input type="number" value={data.amount} onChange={e => setData('amount', e.target.value)} className="input-field" min="0" />
                            {errors.amount && <p className="text-xs text-red-500 mt-1">{errors.amount}</p>}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Tanggal *</label>
                            <input type="date" value={data.expense_date} onChange={e => setData('expense_date', e.target.value)} className="input-field" />
                            {errors.expense_date && <p className="text-xs text-red-500 mt-1">{errors.expense_date}</p>}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Kategori *</label>
                            <select value={data.category} onChange={e => setData('category', e.target.value)} className="input-field">
                                {Object.entries(CATEGORIES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Tipe Pengeluaran *</label>
                            <select value={data.expense_type} onChange={e => setData('expense_type', e.target.value)} className="input-field">
                                <option value="recurring">Rutin</option>
                                <option value="incidental">Insidentil</option>
                            </select>
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-slate-700 mb-1">Deskripsi</label>
                            <textarea value={data.description} onChange={e => setData('description', e.target.value)} rows={2} className="input-field" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Bukti/Kwitansi</label>
                            {expense.receipt_file && <p className="text-xs text-slate-400 mb-1">File: {expense.receipt_file.split('/').pop()}</p>}
                            <input type="file" accept="image/*,.pdf" onChange={e => setData('receipt_file', e.target.files[0])} className="input-field file:mr-3 file:rounded-lg file:border-0 file:bg-royal-50 file:px-3 file:py-1 file:text-sm file:font-medium file:text-royal-600" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Catatan</label>
                            <input type="text" value={data.notes} onChange={e => setData('notes', e.target.value)} className="input-field" />
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                        <Link href="/admin/expenses" className="btn-secondary">Batal</Link>
                        <button type="submit" disabled={processing} className="btn-primary flex items-center gap-2">
                            <Save className="h-4 w-4" /> {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                        </button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
