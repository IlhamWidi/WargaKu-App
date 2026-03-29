import { Head, Link } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import Badge from '../../../Components/Badge';
import { formatRupiah, formatDate, paymentMethodLabel, getMonthName, billTypeLabel } from '../../../Utils/helpers';
import { ArrowLeft, CreditCard, User, Calendar, FileText } from 'lucide-react';

export default function Show({ payment }) {
    return (
        <AdminLayout title="Detail Pembayaran">
            <Head title="Detail Pembayaran" />

            <div className="max-w-3xl mx-auto space-y-6">
                <Link href="/admin/payments" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-royal-600 transition">
                    <ArrowLeft className="h-4 w-4" /> Kembali
                </Link>

                <div className="card-premium">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center">
                            <CreditCard className="h-6 w-6 text-white" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-slate-800">Pembayaran #{payment.id}</h2>
                            <p className="text-sm text-slate-500">{formatDate(payment.payment_date)}</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                        <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                            <User className="h-5 w-5 text-royal-500" />
                            <div>
                                <p className="text-xs text-slate-400">Penghuni</p>
                                <p className="text-sm font-medium text-slate-700">{payment.resident?.full_name}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                            <Calendar className="h-5 w-5 text-royal-500" />
                            <div>
                                <p className="text-xs text-slate-400">Metode</p>
                                <Badge color={payment.payment_method === 'cash' ? 'info' : 'royal'}>
                                    {paymentMethodLabel(payment.payment_method)}
                                </Badge>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl bg-gradient-to-r from-emerald-50 to-royal-50 p-5 text-center mb-6">
                        <p className="text-sm text-slate-500 mb-1">Total Pembayaran</p>
                        <p className="text-3xl font-bold text-emerald-600">{formatRupiah(payment.total_amount)}</p>
                    </div>

                    {payment.notes && (
                        <div className="p-3 bg-slate-50 rounded-xl mb-4">
                            <p className="text-xs text-slate-400 mb-1">Keterangan</p>
                            <p className="text-sm text-slate-700">{payment.notes}</p>
                        </div>
                    )}

                    {payment.recorder && (
                        <p className="text-xs text-slate-400">Dicatat oleh: {payment.recorder.name}</p>
                    )}

                    {payment.proof_file && (
                        <div className="mt-4 p-3 bg-slate-50 rounded-xl flex items-center gap-2">
                            <FileText className="h-4 w-4 text-slate-400" />
                            <a href={`/storage/${payment.proof_file}`} target="_blank" className="text-sm text-royal-600 hover:underline">
                                Lihat Bukti Pembayaran
                            </a>
                        </div>
                    )}
                </div>

                {/* Bill Details */}
                {payment.details?.length > 0 && (
                    <div className="card">
                        <h3 className="text-base font-semibold text-slate-800 mb-4">Tagihan Terbayar</h3>
                        <div className="space-y-2">
                            {payment.details.map(detail => (
                                <div key={detail.id} className="flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:bg-slate-50 transition">
                                    <div>
                                        <p className="text-sm font-medium text-slate-700">
                                            {detail.bill ? `${billTypeLabel(detail.bill.bill_type)} - ${getMonthName(detail.bill.bill_month)} ${detail.bill.bill_year}` : 'Tagihan'}
                                        </p>
                                        {detail.bill?.house && (
                                            <p className="text-xs text-slate-400">Rumah {detail.bill.house.block}-{detail.bill.house.house_number}</p>
                                        )}
                                    </div>
                                    <span className="text-sm font-semibold text-emerald-600">{formatRupiah(detail.amount)}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}
