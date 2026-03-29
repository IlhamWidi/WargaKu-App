import { Head, Link, router, useForm } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import Badge from '../../../Components/Badge';
import Modal from '../../../Components/Modal';
import { formatDate, formatRupiah, billTypeLabel, billStatusInfo } from '../../../Utils/helpers';
import { ArrowLeft, Pencil, Home, Users, UserPlus, UserMinus, Receipt, Calendar } from 'lucide-react';
import { useState } from 'react';

export default function Show({ house, availableResidents }) {
    const bills = house.bills || [];
    const [showAssign, setShowAssign] = useState(false);
    const assignForm = useForm({ resident_id: '', start_date: new Date().toISOString().split('T')[0] });

    const typeLabels = { permanent: 'Tetap', contract: 'Kontrak', flexible: 'Fleksibel' };
    const typeColors = { permanent: 'royal', contract: 'peach', flexible: 'info' };

    function handleAssign(e) {
        e.preventDefault();
        assignForm.post(`/admin/houses/${house.id}/assign-resident`, {
            onSuccess: () => setShowAssign(false),
        });
    }

    function handleRemove(occupantId) {
        if (confirm('Yakin ingin mengeluarkan penghuni dari rumah ini?')) {
            router.post(`/admin/houses/${house.id}/remove-resident`, { occupant_id: occupantId });
        }
    }

    return (
        <AdminLayout title="Detail Rumah">
            <Head title={`Rumah ${house.block}-${house.house_number}`} />

            <div className="max-w-4xl mx-auto space-y-6">
                <div className="flex items-center justify-between">
                    <Link href="/admin/houses" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-royal-600 transition">
                        <ArrowLeft className="h-4 w-4" /> Kembali
                    </Link>
                    <Link href={`/admin/houses/${house.id}/edit`} className="btn-primary inline-flex items-center gap-2">
                        <Pencil className="h-4 w-4" /> Edit
                    </Link>
                </div>

                {/* House Info */}
                <div className="card-premium">
                    <div className="flex items-center gap-4 mb-4">
                        <div className={`h-16 w-16 rounded-2xl flex items-center justify-center ${house.occupancy_status === 'occupied' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>
                            <Home className="h-8 w-8" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-slate-800">{house.block}-{house.house_number}</h2>
                            <div className="flex gap-2 mt-1">
                                <Badge color={typeColors[house.house_type]}>{typeLabels[house.house_type]}</Badge>
                                <Badge color={house.occupancy_status === 'occupied' ? 'success' : 'warning'}>
                                    {house.occupancy_status === 'occupied' ? 'Dihuni' : 'Kosong'}
                                </Badge>
                            </div>
                        </div>
                    </div>
                    {house.notes && <p className="text-sm text-slate-500 mt-2">{house.notes}</p>}
                </div>

                {/* Current Occupant */}
                <div className="card">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-base font-semibold text-slate-800 flex items-center gap-2">
                            <Users className="h-5 w-5 text-royal-500" /> Penghuni Saat Ini
                        </h3>
                        {house.occupancy_status === 'vacant' && (
                            <button onClick={() => setShowAssign(true)} className="btn-primary text-sm flex items-center gap-1">
                                <UserPlus className="h-4 w-4" /> Tempatkan Penghuni
                            </button>
                        )}
                    </div>

                    {house.active_occupant ? (
                        <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-xl border border-emerald-200">
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-xl bg-emerald-200 text-emerald-700 flex items-center justify-center font-bold">
                                    {house.active_occupant.resident?.full_name?.charAt(0)}
                                </div>
                                <div>
                                    <p className="font-medium text-slate-800">{house.active_occupant.resident?.full_name}</p>
                                    <p className="text-xs text-slate-500">Sejak {formatDate(house.active_occupant.start_date)}</p>
                                </div>
                            </div>
                            <button onClick={() => handleRemove(house.active_occupant.id)} className="btn-danger text-sm flex items-center gap-1">
                                <UserMinus className="h-4 w-4" /> Keluarkan
                            </button>
                        </div>
                    ) : (
                        <p className="text-sm text-slate-400 italic text-center py-4">Rumah ini belum ada penghuni.</p>
                    )}
                </div>

                {/* Occupancy History */}
                <div className="card">
                    <h3 className="text-base font-semibold text-slate-800 flex items-center gap-2 mb-4">
                        <Calendar className="h-5 w-5 text-slate-400" /> Riwayat Penghuni
                    </h3>
                    {house.occupants?.length > 0 ? (
                        <div className="space-y-2">
                            {house.occupants.map(occ => (
                                <div key={occ.id} className={`flex items-center justify-between p-3 rounded-xl border ${occ.is_active ? 'border-emerald-200 bg-emerald-50' : 'border-slate-100 bg-slate-50'}`}>
                                    <div>
                                        <p className="text-sm font-medium text-slate-700">{occ.resident?.full_name}</p>
                                        <p className="text-xs text-slate-400">{formatDate(occ.start_date)} - {occ.end_date ? formatDate(occ.end_date) : 'Sekarang'}</p>
                                    </div>
                                    <Badge color={occ.is_active ? 'success' : 'neutral'}>{occ.is_active ? 'Aktif' : 'Selesai'}</Badge>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-slate-400 italic">Belum ada riwayat penghuni.</p>
                    )}
                </div>

                {/* Recent Bills */}
                <div className="card">
                    <h3 className="text-base font-semibold text-slate-800 flex items-center gap-2 mb-4">
                        <Receipt className="h-5 w-5 text-amber-500" /> Tagihan Terbaru
                    </h3>
                    {bills?.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead className="bg-slate-50 border-b border-slate-200">
                                    <tr>
                                        <th className="px-3 py-2 text-left font-semibold text-slate-600">Periode</th>
                                        <th className="px-3 py-2 text-left font-semibold text-slate-600">Tipe</th>
                                        <th className="px-3 py-2 text-right font-semibold text-slate-600">Nominal</th>
                                        <th className="px-3 py-2 text-center font-semibold text-slate-600">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {bills.map(bill => {
                                        const si = billStatusInfo(bill.status);
                                        return (
                                            <tr key={bill.id} className="hover:bg-slate-50/50">
                                                <td className="px-3 py-2 text-slate-700">{bill.bill_month}/{bill.bill_year}</td>
                                                <td className="px-3 py-2 text-slate-600">{billTypeLabel(bill.bill_type)}</td>
                                                <td className="px-3 py-2 text-right text-slate-700">{formatRupiah(bill.amount)}</td>
                                                <td className="px-3 py-2 text-center"><Badge color={si.color}>{si.label}</Badge></td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <p className="text-sm text-slate-400 italic">Belum ada tagihan.</p>
                    )}
                </div>

                {/* Assign Modal */}
                <Modal show={showAssign} onClose={() => setShowAssign(false)} title="Tempatkan Penghuni" size="md">
                    <form onSubmit={handleAssign} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Pilih Penghuni *</label>
                            <select value={assignForm.data.resident_id} onChange={e => assignForm.setData('resident_id', e.target.value)} className="input-field">
                                <option value="">-- Pilih --</option>
                                {availableResidents?.map(r => (
                                    <option key={r.id} value={r.id}>{r.full_name}</option>
                                ))}
                            </select>
                            {assignForm.errors.resident_id && <p className="text-xs text-red-500 mt-1">{assignForm.errors.resident_id}</p>}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Tanggal Mulai *</label>
                            <input type="date" value={assignForm.data.start_date} onChange={e => assignForm.setData('start_date', e.target.value)} className="input-field" />
                        </div>
                        <div className="flex justify-end gap-3 pt-3">
                            <button type="button" onClick={() => setShowAssign(false)} className="btn-secondary">Batal</button>
                            <button type="submit" disabled={assignForm.processing} className="btn-primary">
                                {assignForm.processing ? 'Menyimpan...' : 'Tempatkan'}
                            </button>
                        </div>
                    </form>
                </Modal>
            </div>
        </AdminLayout>
    );
}
