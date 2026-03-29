import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import Pagination from '../../../Components/Pagination';
import Badge from '../../../Components/Badge';
import EmptyState from '../../../Components/EmptyState';
import { formatDate, residentTypeLabel } from '../../../Utils/helpers';
import { Users, Plus, Search, Eye, Pencil, Trash2, Filter, UserCheck, UserX } from 'lucide-react';
import { useState } from 'react';

export default function Index({ residents, filters }) {
    const [search, setSearch] = useState(filters?.search || '');
    const [type, setType] = useState(filters?.type || '');
    const [status, setStatus] = useState(filters?.status || '');

    function handleFilter(e) {
        e.preventDefault();
        router.get('/admin/residents', { search, type, status }, { preserveState: true, replace: true });
    }

    function handleReset() {
        setSearch('');
        setType('');
        setStatus('');
        router.get('/admin/residents', {}, { preserveState: true, replace: true });
    }

    function handleDelete(resident) {
        if (confirm(`Yakin ingin menghapus data penghuni "${resident.full_name}"?`)) {
            router.delete(`/admin/residents/${resident.id}`);
        }
    }

    return (
        <AdminLayout title="Data Penghuni">
            <Head title="Data Penghuni" />

            <div className="space-y-4">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <p className="text-sm text-slate-500">Kelola data warga penghuni perumahan</p>
                    <Link href="/admin/residents/create" className="btn-primary inline-flex items-center gap-2 w-fit">
                        <Plus className="h-4 w-4" />
                        Tambah Penghuni
                    </Link>
                </div>

                {/* Filter */}
                <div className="card">
                    <form onSubmit={handleFilter} className="flex flex-col md:flex-row gap-3">
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            <input
                                type="text"
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                placeholder="Cari nama atau telepon..."
                                className="input-field pl-10"
                            />
                        </div>
                        <select value={type} onChange={e => setType(e.target.value)} className="input-field md:w-40">
                            <option value="">Semua Tipe</option>
                            <option value="permanent">Tetap</option>
                            <option value="contract">Kontrak</option>
                        </select>
                        <select value={status} onChange={e => setStatus(e.target.value)} className="input-field md:w-40">
                            <option value="">Semua Status</option>
                            <option value="active">Aktif</option>
                            <option value="inactive">Nonaktif</option>
                        </select>
                        <div className="flex gap-2">
                            <button type="submit" className="btn-primary flex items-center gap-2">
                                <Filter className="h-4 w-4" />
                                Filter
                            </button>
                            <button type="button" onClick={handleReset} className="btn-secondary">Reset</button>
                        </div>
                    </form>
                </div>

                {/* Table */}
                {residents.data?.length > 0 ? (
                    <div className="card overflow-hidden !p-0">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-50 border-b border-slate-200">
                                    <tr>
                                        <th className="px-4 py-3 font-semibold text-slate-600">Nama</th>
                                        <th className="px-4 py-3 font-semibold text-slate-600">Telepon</th>
                                        <th className="px-4 py-3 font-semibold text-slate-600">Tipe</th>
                                        <th className="px-4 py-3 font-semibold text-slate-600">Rumah</th>
                                        <th className="px-4 py-3 font-semibold text-slate-600">Status</th>
                                        <th className="px-4 py-3 font-semibold text-slate-600 text-center">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {residents.data.map(resident => (
                                        <tr key={resident.id} className="hover:bg-slate-50/50 transition-colors">
                                            <td className="px-4 py-3">
                                                <div className="font-medium text-slate-800">{resident.full_name}</div>
                                                {resident.user?.email && (
                                                    <div className="text-xs text-slate-400">{resident.user.email}</div>
                                                )}
                                            </td>
                                            <td className="px-4 py-3 text-slate-600">{resident.phone || '-'}</td>
                                            <td className="px-4 py-3">
                                                <Badge color={resident.resident_type === 'permanent' ? 'royal' : 'peach'}>
                                                    {residentTypeLabel(resident.resident_type)}
                                                </Badge>
                                            </td>
                                            <td className="px-4 py-3 text-slate-600">
                                                {resident.active_occupancy?.house
                                                    ? `${resident.active_occupancy.house.block}-${resident.active_occupancy.house.house_number}`
                                                    : <span className="text-slate-400 italic">Belum ditempati</span>
                                                }
                                            </td>
                                            <td className="px-4 py-3">
                                                <Badge color={resident.is_active ? 'success' : 'danger'}>
                                                    {resident.is_active ? 'Aktif' : 'Nonaktif'}
                                                </Badge>
                                            </td>
                                            <td className="px-4 py-3">
                                                <div className="flex items-center justify-center gap-1">
                                                    <Link href={`/admin/residents/${resident.id}`} className="p-1.5 rounded-lg hover:bg-royal-50 text-royal-600 transition">
                                                        <Eye className="h-4 w-4" />
                                                    </Link>
                                                    <Link href={`/admin/residents/${resident.id}/edit`} className="p-1.5 rounded-lg hover:bg-amber-50 text-amber-600 transition">
                                                        <Pencil className="h-4 w-4" />
                                                    </Link>
                                                    <button onClick={() => handleDelete(resident)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-500 transition">
                                                        <Trash2 className="h-4 w-4" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        {residents.last_page > 1 && (
                            <div className="border-t border-slate-100 px-4 py-3">
                                <Pagination links={residents} />
                            </div>
                        )}
                    </div>
                ) : (
                    <EmptyState
                        icon={Users}
                        title="Belum ada data penghuni"
                        description="Tambahkan data penghuni untuk mulai mengelola warga perumahan."
                        action={<Link href="/admin/residents/create" className="btn-primary">Tambah Penghuni</Link>}
                    />
                )}
            </div>
        </AdminLayout>
    );
}
