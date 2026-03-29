import { Head, Link } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import Badge from '../../../Components/Badge';
import { formatDate, formatRupiah, residentTypeLabel, billTypeLabel, billStatusInfo } from '../../../Utils/helpers';
import { ArrowLeft, Pencil, Home, Receipt, CreditCard, User, Phone, FileText, Calendar } from 'lucide-react';

export default function Show({ resident }) {
    const bills = resident.bills || [];
    const payments = resident.payments || [];
    return (
        <AdminLayout title="Detail Penghuni">
            <Head title={`Detail - ${resident.full_name}`} />

            <div className="max-w-5xl mx-auto space-y-6">
                <div className="flex items-center justify-between">
                    <Link href="/admin/residents" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-royal-600 transition">
                        <ArrowLeft className="h-4 w-4" /> Kembali
                    </Link>
                    <Link href={`/admin/residents/${resident.id}/edit`} className="btn-primary inline-flex items-center gap-2">
                        <Pencil className="h-4 w-4" /> Edit
                    </Link>
                </div>

                {/* Profile Card */}
                <div className="card-premium">
                    <div className="flex flex-col md:flex-row gap-6">
                        <div className="flex-shrink-0">
                            <div className="h-24 w-24 rounded-2xl bg-gradient-to-br from-royal-400 to-royal-600 flex items-center justify-center text-white text-3xl font-bold">
                                {resident.full_name?.charAt(0)}
                            </div>
                        </div>
                        <div className="flex-1 space-y-4">
                            <div>
                                <div className="flex items-center gap-3 mb-1">
                                    <h2 className="text-xl font-bold text-slate-800">{resident.full_name}</h2>
                                    <Badge color={resident.is_active ? 'success' : 'danger'}>
                                        {resident.is_active ? 'Aktif' : 'Nonaktif'}
                                    </Badge>
                                    <Badge color={resident.resident_type === 'permanent' ? 'royal' : 'peach'}>
                                        {residentTypeLabel(resident.resident_type)}
                                    </Badge>
                                </div>
                                {resident.user?.email && (
                                    <p className="text-sm text-slate-400">{resident.user.email}</p>
                                )}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <div className="flex items-center gap-2 text-sm">
                                    <Phone className="h-4 w-4 text-slate-400" />
                                    <span className="text-slate-600">{resident.phone || '-'}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                    <User className="h-4 w-4 text-slate-400" />
                                    <span className="text-slate-600 capitalize">{resident.marital_status === 'married' ? 'Menikah' : resident.marital_status === 'single' ? 'Belum Menikah' : resident.marital_status}</span>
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

                {/* Occupancy */}
                <div className="card">
                    <h3 className="text-base font-semibold text-slate-800 mb-4 flex items-center gap-2">
                        <Home className="h-5 w-5 text-royal-500" /> Riwayat Hunian
                    </h3>
                    {resident.occupancies?.length > 0 ? (
                        <div className="space-y-3">
                            {resident.occupancies.map(occ => (
                                <div key={occ.id} className={`flex items-center justify-between p-3 rounded-xl border ${occ.is_active ? 'bg-emerald-50 border-emerald-200' : 'bg-slate-50 border-slate-200'}`}>
                                    <div>
                                        <p className="font-medium text-slate-800">
                                            {occ.house?.block}-{occ.house?.house_number}
                                        </p>
                                        <p className="text-xs text-slate-500">
                                            {formatDate(occ.start_date)} - {occ.end_date ? formatDate(occ.end_date) : 'Sekarang'}
                                        </p>
                                    </div>
                                    <Badge color={occ.is_active ? 'success' : 'neutral'}>
                                        {occ.is_active ? 'Aktif' : 'Selesai'}
                                    </Badge>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-slate-400 italic">Belum ada riwayat hunian.</p>
                    )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Recent Bills */}
                    <div className="card">
                        <h3 className="text-base font-semibold text-slate-800 mb-4 flex items-center gap-2">
                            <Receipt className="h-5 w-5 text-amber-500" /> Tagihan Terbaru
                        </h3>
                        {bills?.length > 0 ? (
                            <div className="space-y-2">
                                {bills.map(bill => {
                                    const statusInfo = billStatusInfo(bill.status);
                                    return (
                                        <div key={bill.id} className="flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:bg-slate-50 transition">
                                            <div>
                                                <p className="text-sm font-medium text-slate-700">
                                                    {billTypeLabel(bill.bill_type)} - {bill.bill_month}/{bill.bill_year}
                                                </p>
                                                <p className="text-xs text-slate-400">{formatRupiah(bill.amount)}</p>
                                            </div>
                                            <Badge color={statusInfo.color}>{statusInfo.label}</Badge>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <p className="text-sm text-slate-400 italic">Belum ada tagihan.</p>
                        )}
                    </div>

                    {/* Recent Payments */}
                    <div className="card">
                        <h3 className="text-base font-semibold text-slate-800 mb-4 flex items-center gap-2">
                            <CreditCard className="h-5 w-5 text-emerald-500" /> Pembayaran Terbaru
                        </h3>
                        {payments?.length > 0 ? (
                            <div className="space-y-2">
                                {payments.map(payment => (
                                    <div key={payment.id} className="flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:bg-slate-50 transition">
                                        <div>
                                            <p className="text-sm font-medium text-slate-700">{formatRupiah(payment.total_amount)}</p>
                                            <p className="text-xs text-slate-400">{formatDate(payment.payment_date)}</p>
                                        </div>
                                        <Badge color="info">{payment.payment_method === 'cash' ? 'Tunai' : payment.payment_method === 'transfer' ? 'Transfer' : 'Lainnya'}</Badge>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-sm text-slate-400 italic">Belum ada pembayaran.</p>
                        )}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
