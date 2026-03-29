import { Head } from '@inertiajs/react';
import ResidentLayout from '../../Layouts/ResidentLayout';
import Badge from '../../Components/Badge';
import { formatDate, residentTypeLabel } from '../../Utils/helpers';
import { User, Phone, Home, Calendar, FileText, MapPin } from 'lucide-react';

export default function Profile({ resident, user }) {
    return (
        <ResidentLayout title="Profil Saya">
            <Head title="Profil Saya" />

            <div className="max-w-3xl mx-auto space-y-6">
                {/* Profile Card */}
                <div className="card-premium">
                    <div className="flex flex-col sm:flex-row gap-6 items-start">
                        <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-royal-400 to-royal-600 flex items-center justify-center text-white text-3xl font-bold flex-shrink-0">
                            {resident.full_name?.charAt(0)}
                        </div>
                        <div className="flex-1 space-y-3">
                            <div>
                                <div className="flex items-center gap-3 mb-1">
                                    <h2 className="text-xl font-bold text-slate-800">{resident.full_name}</h2>
                                    <Badge color={resident.resident_type === 'permanent' ? 'royal' : 'peach'}>
                                        {residentTypeLabel(resident.resident_type)}
                                    </Badge>
                                </div>
                                {user?.email && (
                                    <p className="text-sm text-slate-400">{user.email}</p>
                                )}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div className="flex items-center gap-2 text-sm">
                                    <Phone className="h-4 w-4 text-slate-400" />
                                    <span className="text-slate-600">{resident.phone || 'Belum diisi'}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                    <User className="h-4 w-4 text-slate-400" />
                                    <span className="text-slate-600 capitalize">
                                        {resident.marital_status === 'married' ? 'Menikah' : resident.marital_status === 'single' ? 'Belum Menikah' : resident.marital_status}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                    <Calendar className="h-4 w-4 text-slate-400" />
                                    <span className="text-slate-600">Bergabung {formatDate(resident.created_at)}</span>
                                </div>
                            </div>

                            {resident.notes && (
                                <div className="flex items-start gap-2 text-sm">
                                    <FileText className="h-4 w-4 text-slate-400 mt-0.5" />
                                    <span className="text-slate-500">{resident.notes}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Current House */}
                {resident.active_occupancy?.house && (
                    <div className="card">
                        <h3 className="text-base font-semibold text-slate-800 mb-4 flex items-center gap-2">
                            <Home className="h-5 w-5 text-royal-500" /> Rumah Saat Ini
                        </h3>
                        <div className="flex items-center gap-4 p-4 bg-emerald-50 rounded-xl border border-emerald-200">
                            <div className="h-12 w-12 rounded-xl bg-emerald-200 text-emerald-700 flex items-center justify-center">
                                <Home className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-lg font-bold text-slate-800">
                                    {resident.active_occupancy.house.block}-{resident.active_occupancy.house.house_number}
                                </p>
                                <p className="text-sm text-slate-500">
                                    Sejak {formatDate(resident.active_occupancy.start_date)}
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Occupancy History */}
                <div className="card">
                    <h3 className="text-base font-semibold text-slate-800 mb-4 flex items-center gap-2">
                        <MapPin className="h-5 w-5 text-slate-400" /> Riwayat Hunian
                    </h3>
                    {resident.occupancies?.length > 0 ? (
                        <div className="space-y-2">
                            {resident.occupancies.map(occ => (
                                <div key={occ.id} className={`flex items-center justify-between p-3 rounded-xl border ${occ.is_active ? 'border-emerald-200 bg-emerald-50' : 'border-slate-200 bg-slate-50'}`}>
                                    <div>
                                        <p className="text-sm font-medium text-slate-700">{occ.house?.block}-{occ.house?.house_number}</p>
                                        <p className="text-xs text-slate-400">{formatDate(occ.start_date)} - {occ.end_date ? formatDate(occ.end_date) : 'Sekarang'}</p>
                                    </div>
                                    <Badge color={occ.is_active ? 'success' : 'neutral'}>{occ.is_active ? 'Aktif' : 'Selesai'}</Badge>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-slate-400 italic">Belum ada riwayat hunian.</p>
                    )}
                </div>
            </div>
        </ResidentLayout>
    );
}
