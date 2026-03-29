import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import Pagination from '../../../Components/Pagination';
import Badge from '../../../Components/Badge';
import EmptyState from '../../../Components/EmptyState';
import { formatRupiah, formatDate } from '../../../Utils/helpers';
import { TrendingDown, Plus, Pencil, Trash2, Filter, Eye } from 'lucide-react';
import { useState } from 'react';

const CATEGORIES = {
    security_salary: 'Gaji Satpam',
    electricity: 'Token Listrik',
    road_repair: 'Perbaikan Jalan',
    drainage_repair: 'Perbaikan Selokan',
    operational: 'Operasional',
    maintenance: 'Perawatan Fasilitas',
    other: 'Lain-lain',
};

export default function Index({ expenses, filters }) {
    const [category, setCategory] = useState(filters?.category || '');
    const [type, setType] = useState(filters?.type || '');

    function handleFilter(e) {
        e.preventDefault();
        router.get('/admin/expenses', { category, type }, { preserveState: true, replace: true });
    }

    function handleReset() {
        setCategory('');
        setType('');
        router.get('/admin/expenses', {}, { preserveState: true, replace: true });
    }

    function handleDelete(expense) {
        if (confirm(`Yakin ingin menghapus pengeluaran "${expense.title}"?`)) {
            router.delete(`/admin/expenses/${expense.id}`);
        }
    }

    return (
        <AdminLayout title="Pengeluaran">
            <Head title="Pengeluaran" />

            <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <p className="text-sm text-slate-500">Kelola pengeluaran kas RT</p>
                    <Link href="/admin/expenses/create" className="btn-primary inline-flex items-center gap-2 w-fit">
                        <Plus className="h-4 w-4" /> Tambah Pengeluaran
                    </Link>
                </div>

                <div className="card">
                    <form onSubmit={handleFilter} className="flex flex-col md:flex-row gap-3">
                        <select value={category} onChange={e => setCategory(e.target.value)} className="input-field md:w-48">
                            <option value="">Semua Kategori</option>
                            {Object.entries(CATEGORIES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                        </select>
                        <select value={type} onChange={e => setType(e.target.value)} className="input-field md:w-40">
                            <option value="">Semua Tipe</option>
                            <option value="recurring">Rutin</option>
                            <option value="incidental">Insidentil</option>
                        </select>
                        <button type="submit" className="btn-primary flex items-center gap-2"><Filter className="h-4 w-4" />Filter</button>
                        <button type="button" onClick={handleReset} className="btn-secondary">Reset</button>
                    </form>
                </div>

                {expenses?.data?.length > 0 ? (
                    <div className="card overflow-hidden !p-0">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-50 border-b border-slate-200">
                                    <tr>
                                        <th className="px-4 py-3 font-semibold text-slate-600">Tanggal</th>
                                        <th className="px-4 py-3 font-semibold text-slate-600">Judul</th>
                                        <th className="px-4 py-3 font-semibold text-slate-600">Kategori</th>
                                        <th className="px-4 py-3 font-semibold text-slate-600">Tipe</th>
                                        <th className="px-4 py-3 font-semibold text-slate-600 text-right">Nominal</th>
                                        <th className="px-4 py-3 font-semibold text-slate-600 text-center">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {expenses.data.map(expense => (
                                        <tr key={expense.id} className="hover:bg-slate-50/50 transition-colors">
                                            <td className="px-4 py-3 text-slate-600">{formatDate(expense.expense_date)}</td>
                                            <td className="px-4 py-3">
                                                <p className="font-medium text-slate-800">{expense.title}</p>
                                                {expense.description && <p className="text-xs text-slate-400 truncate max-w-xs">{expense.description}</p>}
                                            </td>
                                            <td className="px-4 py-3 text-slate-600">{CATEGORIES[expense.category] || expense.category}</td>
                                            <td className="px-4 py-3">
                                                <Badge color={expense.expense_type === 'recurring' ? 'royal' : 'peach'}>
                                                    {expense.expense_type === 'recurring' ? 'Rutin' : 'Insidentil'}
                                                </Badge>
                                            </td>
                                            <td className="px-4 py-3 text-right font-semibold text-red-500">{formatRupiah(expense.amount)}</td>
                                            <td className="px-4 py-3">
                                                <div className="flex items-center justify-center gap-1">
                                                    <Link href={`/admin/expenses/${expense.id}/edit`} className="p-1.5 rounded-lg hover:bg-amber-50 text-amber-600 transition">
                                                        <Pencil className="h-4 w-4" />
                                                    </Link>
                                                    <button onClick={() => handleDelete(expense)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-500 transition">
                                                        <Trash2 className="h-4 w-4" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        {expenses.last_page > 1 && (
                            <div className="border-t border-slate-100 px-4 py-3">
                                <Pagination links={expenses} />
                            </div>
                        )}
                    </div>
                ) : (
                    <EmptyState icon={TrendingDown} title="Belum ada pengeluaran" description="Catat pengeluaran kas RT." action={<Link href="/admin/expenses/create" className="btn-primary">Tambah Pengeluaran</Link>} />
                )}
            </div>
        </AdminLayout>
    );
}
