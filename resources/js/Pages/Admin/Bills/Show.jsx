import { Head, Link } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import Badge from '../../../Components/Badge';
import { formatRupiah, formatDate, getMonthName, billTypeLabel, billStatusInfo } from '../../../Utils/helpers';
import { ArrowLeft, Receipt, CreditCard, Home, User } from 'lucide-react';

export default function Show({ bill }) {
    const si = billStatusInfo(bill.status);

    return (
        <AdminLayout title="Detail Tagihan">
            <Head title="Detail Tagihan" />

            <div className="max-w-3xl mx-auto space-y-6">
                <Link href="/admin/bills" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-royal-600 transition">
                    <ArrowLeft className="h-4 w-4" /> Kembali
                </Link>

                <div className="card-premium">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
                                <Receipt className="h-6 w-6 text-white" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-slate-800">
                                    {billTypeLabel(bill.bill_type)}
                                </h2>
                                <p className="text-sm text-slate-500">
                                    {getMonthName(bill.bill_month)} {bill.bill_year}
                                </p>
                            </div>
                        </div>
                        <Badge color={si.color} className="text-sm px-3 py-1">{si.label}</Badge>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                        <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                            <Home className="h-5 w-5 text-royal-500" />
                            <div>
                                <p className="text-xs text-slate-400">Rumah</p>
                                <p className="text-sm font-medium text-slate-700">{bill.house?.block}-{bill.house?.house_number}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                            <User className="h-5 w-5 text-royal-500" />
                            <div>
                                <p className="text-xs text-slate-400">Penghuni</p>
                                <p className="text-sm font-medium text-slate-700">{bill.resident?.full_name || '-'}</p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl bg-gradient-to-r from-royal-50 to-peach-50 p-4 space-y-3">
                        <div className="flex justify-between">
                            <span className="text-sm text-slate-500">Nominal Tagihan</span>
                            <span className="text-sm font-bold text-slate-800">{formatRupiah(bill.amount)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-sm text-slate-500">Terbayar</span>
                            <span className="text-sm font-bold text-emerald-600">{formatRupiah(bill.paid_amount)}</span>
                        </div>
                        <hr className="border-slate-200" />
                        <div className="flex justify-between">
                            <span className="text-sm font-medium text-slate-600">Sisa</span>
                            <span className="text-sm font-bold text-red-500">{formatRupiah(bill.amount - bill.paid_amount)}</span>
                        </div>
                        {bill.due_date && (
                            <div className="flex justify-between">
                                <span className="text-sm text-slate-500">Jatuh Tempo</span>
                                <span className="text-sm text-slate-600">{formatDate(bill.due_date)}</span>
                            </div>
                        )}
                        {bill.paid_date && (
                            <div className="flex justify-between">
                                <span className="text-sm text-slate-500">Tanggal Bayar</span>
                                <span className="text-sm text-slate-600">{formatDate(bill.paid_date)}</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Payment Details */}
                {bill.payment_details?.length > 0 && (
                    <div className="card">
                        <h3 className="text-base font-semibold text-slate-800 flex items-center gap-2 mb-4">
                            <CreditCard className="h-5 w-5 text-emerald-500" /> Riwayat Pembayaran
                        </h3>
                        <div className="space-y-2">
                            {bill.payment_details.map(pd => (
                                <div key={pd.id} className="flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:bg-slate-50 transition">
                                    <div>
                                        <p className="text-sm font-medium text-slate-700">{formatRupiah(pd.amount)}</p>
                                        <p className="text-xs text-slate-400">
                                            {pd.payment?.payment_date ? formatDate(pd.payment.payment_date) : '-'} •{' '}
                                            {pd.payment?.payment_method === 'cash' ? 'Tunai' : pd.payment?.payment_method === 'transfer' ? 'Transfer' : 'Lainnya'}
                                        </p>
                                    </div>
                                    {pd.payment?.id && (
                                        <Link href={`/admin/payments/${pd.payment.id}`} className="text-xs text-royal-600 hover:underline">
                                            Lihat Detail
                                        </Link>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}
