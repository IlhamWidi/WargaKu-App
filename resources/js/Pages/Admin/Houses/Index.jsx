import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import Badge from '../../../Components/Badge';
import Pagination from '../../../Components/Pagination';
import EmptyState from '../../../Components/EmptyState';
import { Home, Plus, Eye, Pencil, Trash2, Search, Filter, Users } from 'lucide-react';
import { useState } from 'react';

export default function Index({ houses, filters }) {
    const [search, setSearch] = useState(filters?.search || '');
    const [status, setStatus] = useState(filters?.status || '');
    const [type, setType] = useState(filters?.type || '');

    function handleFilter(e) {
        e.preventDefault();
        router.get('/admin/houses', { search, status, type }, { preserveState: true, replace: true });
    }

    function handleReset() {
        setSearch(''); setStatus(''); setType('');
        router.get('/admin/houses', {}, { preserveState: true, replace: true });
    }

    function handleDelete(house) {
        if (confirm(`Yakin ingin menghapus rumah ${house.block}-${house.house_number}?`)) {
            router.delete(`/admin/houses/${house.id}`);
        }
    }

    const typeColors = { permanent: 'royal', contract: 'peach', flexible: 'info' };
    const typeLabels = { permanent: 'Tetap', contract: 'Kontrak', flexible: 'Fleksibel' };
    const statusColors = { occupied: 'success', vacant: 'warning' };
    const statusLabels = { occupied: 'Dihuni', vacant: 'Kosong' };

    return (
        <AdminLayout title="Data Rumah">
            <Head title="Data Rumah" />

            <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <p className="text-sm text-slate-500">Kelola data rumah perumahan (20 unit)</p>
                    <Link href="/admin/houses/create" className="btn-primary inline-flex items-center gap-2 w-fit">
                        <Plus className="h-4 w-4" /> Tambah Rumah
                    </Link>
                </div>

                {/* Filter */}
                <div className="card">
                    <form onSubmit={handleFilter} className="flex flex-col md:flex-row gap-3">
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari nomor rumah atau blok..." className="input-field pl-10" />
                        </div>
                        <select value={type} onChange={e => setType(e.target.value)} className="input-field md:w-40">
                            <option value="">Semua Tipe</option>
                            <option value="permanent">Tetap</option>
                            <option value="contract">Kontrak</option>
                            <option value="flexible">Fleksibel</option>
                        </select>
                        <select value={status} onChange={e => setStatus(e.target.value)} className="input-field md:w-40">
                            <option value="">Semua Status</option>
                            <option value="occupied">Dihuni</option>
                            <option value="vacant">Kosong</option>
                        </select>
                        <div className="flex gap-2">
                            <button type="submit" className="btn-primary flex items-center gap-2"><Filter className="h-4 w-4" />Filter</button>
                            <button type="button" onClick={handleReset} className="btn-secondary">Reset</button>
                        </div>
                    </form>
                </div>

                {/* Grid */}
                {houses?.data?.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        {houses.data.map(house => (
                            <div key={house.id} className="card hover:shadow-lg transition-shadow group">
                                <div className="flex items-start justify-between mb-3">
                                    <div className="flex items-center gap-2">
                                        <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${house.occupancy_status === 'occupied' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>
                                            <Home className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <p className="text-lg font-bold text-slate-800">{house.block}-{house.house_number}</p>
                                            <Badge color={typeColors[house.house_type]}>{typeLabels[house.house_type]}</Badge>
                                        </div>
                                    </div>
                                    <Badge color={statusColors[house.occupancy_status]}>{statusLabels[house.occupancy_status]}</Badge>
                                </div>

                                {house.active_occupant?.resident && (
                                    <div className="flex items-center gap-2 p-2 bg-slate-50 rounded-lg mb-3">
                                        <Users className="h-4 w-4 text-slate-400" />
                                        <span className="text-sm text-slate-600 truncate">{house.active_occupant.resident.full_name}</span>
                                    </div>
                                )}

                                {house.occupancy_status === 'vacant' && (
                                    <div className="p-2 bg-amber-50 rounded-lg mb-3 text-center">
                                        <span className="text-xs text-amber-600">Belum ada penghuni</span>
                                    </div>
                                )}

                                <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Link href={`/admin/houses/${house.id}`} className="p-1.5 rounded-lg hover:bg-royal-50 text-royal-600"><Eye className="h-4 w-4" /></Link>
                                    <Link href={`/admin/houses/${house.id}/edit`} className="p-1.5 rounded-lg hover:bg-amber-50 text-amber-600"><Pencil className="h-4 w-4" /></Link>
                                    <button onClick={() => handleDelete(house)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-500"><Trash2 className="h-4 w-4" /></button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <EmptyState icon={Home} title="Belum ada data rumah" description="Tambahkan data rumah untuk mulai mengelola perumahan." action={<Link href="/admin/houses/create" className="btn-primary">Tambah Rumah</Link>} />
                )}

                {/* Pagination */}
                {houses?.last_page > 1 && (
                    <Pagination links={houses} />
                )}
            </div>
        </AdminLayout>
    );
}
