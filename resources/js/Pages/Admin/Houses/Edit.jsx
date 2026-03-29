import { Head, useForm, Link } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { ArrowLeft, Save } from 'lucide-react';

export default function Edit({ house }) {
    const { data, setData, put, processing, errors } = useForm({
        house_number: house.house_number || '',
        block: house.block || 'A',
        house_type: house.house_type || 'permanent',
        occupancy_status: house.occupancy_status || 'vacant',
        notes: house.notes || '',
    });

    function handleSubmit(e) {
        e.preventDefault();
        put(`/admin/houses/${house.id}`);
    }

    return (
        <AdminLayout title="Edit Rumah">
            <Head title="Edit Rumah" />
            <div className="max-w-2xl mx-auto space-y-4">
                <Link href={`/admin/houses/${house.id}`} className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-royal-600 transition">
                    <ArrowLeft className="h-4 w-4" /> Kembali ke Detail
                </Link>

                <form onSubmit={handleSubmit} className="card space-y-5">
                    <h3 className="text-lg font-semibold text-slate-800 border-b border-slate-100 pb-3">Edit Data Rumah</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Nomor Rumah *</label>
                            <input type="text" value={data.house_number} onChange={e => setData('house_number', e.target.value)} className="input-field" />
                            {errors.house_number && <p className="text-xs text-red-500 mt-1">{errors.house_number}</p>}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Blok *</label>
                            <select value={data.block} onChange={e => setData('block', e.target.value)} className="input-field">
                                <option value="A">Blok A</option>
                                <option value="B">Blok B</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Tipe Rumah *</label>
                            <select value={data.house_type} onChange={e => setData('house_type', e.target.value)} className="input-field">
                                <option value="permanent">Tetap</option>
                                <option value="contract">Kontrak</option>
                                <option value="flexible">Fleksibel</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Status Hunian</label>
                            <select value={data.occupancy_status} onChange={e => setData('occupancy_status', e.target.value)} className="input-field">
                                <option value="vacant">Kosong</option>
                                <option value="occupied">Dihuni</option>
                            </select>
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-slate-700 mb-1">Catatan</label>
                            <textarea value={data.notes} onChange={e => setData('notes', e.target.value)} rows={3} className="input-field" />
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                        <Link href={`/admin/houses/${house.id}`} className="btn-secondary">Batal</Link>
                        <button type="submit" disabled={processing} className="btn-primary flex items-center gap-2">
                            <Save className="h-4 w-4" /> {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                        </button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
