import { Head } from '@inertiajs/react';
import ResidentLayout from '../../Layouts/ResidentLayout';
import StatCard from '../../Components/StatCard';
import Badge from '../../Components/Badge';
import { formatRupiah, formatDate, getMonthName, billTypeLabel, billStatusInfo, paymentMethodLabel } from '../../Utils/helpers';
import { Receipt, CreditCard, AlertTriangle, CheckCircle } from 'lucide-react';

export default function Dashboard({ resident, currentBills, totalOutstanding, recentPayments, summary }) {
    return (
        <ResidentLayout title="Dashboard">
            <Head title="Dashboard Warga" />

            <div className="space-y-6">
                {/* Welcome */}
                <div className="card-premium bg-gradient-to-r from-royal-600 to-royal-700 text-white">
                    <h2 className="text-xl font-bold">Selamat datang, {resident?.full_name}! 👋</h2>
                    <p className="text-royal-100 text-sm mt-1">
                        {resident?.active_occupancy?.house
                            ? `Rumah ${resident.active_occupancy.house.block}-${resident.active_occupancy.house.house_number}`
                            : 'Belum memiliki rumah terdaftar'
                        }
                    </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <StatCard
                        title="Tagihan Belum Lunas"
                        value={summary?.unpaid_count || 0}
                        subtitle="tagihan aktif"
                        icon={Receipt}
                        color="amber"
                    />
                    <StatCard
                        title="Total Tunggakan"
                        value={formatRupiah(totalOutstanding)}
                        icon={AlertTriangle}
                        color="red"
                    />
                    <StatCard
                        title="Tagihan Lunas"
                        value={summary?.paid_count || 0}
                        subtitle="bulan ini"
                        icon={CheckCircle}
                        color="emerald"
                    />
                    <StatCard
                        title="Total Dibayar"
                        value={formatRupiah(summary?.total_paid)}
                        subtitle="tahun ini"
                        icon={CreditCard}
                        color="royal"
                    />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Current Bills */}
                    <div className="card">
                        <h3 className="text-base font-semibold text-slate-800 mb-4 flex items-center gap-2">
                            <Receipt className="h-5 w-5 text-amber-500" /> Tagihan Terbaru
                        </h3>
                        {currentBills?.length > 0 ? (
                            <div className="space-y-2">
                                {currentBills.map(bill => {
                                    const si = billStatusInfo(bill.status);
                                    return (
                                        <div key={bill.id} className="flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:bg-slate-50 transition">
                                            <div>
                                                <p className="text-sm font-medium text-slate-700">
                                                    {billTypeLabel(bill.bill_type)}
                                                </p>
                                                <p className="text-xs text-slate-400">
                                                    {getMonthName(bill.bill_month)} {bill.bill_year}
                                                </p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-sm font-semibold text-slate-800">{formatRupiah(bill.amount)}</p>
                                                <Badge color={si.color}>{si.label}</Badge>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <p className="text-sm text-slate-400 italic text-center py-4">Tidak ada tagihan aktif. 🎉</p>
                        )}
                    </div>

                    {/* Recent Payments */}
                    <div className="card">
                        <h3 className="text-base font-semibold text-slate-800 mb-4 flex items-center gap-2">
                            <CreditCard className="h-5 w-5 text-emerald-500" /> Pembayaran Terakhir
                        </h3>
                        {recentPayments?.length > 0 ? (
                            <div className="space-y-2">
                                {recentPayments.map(payment => (
                                    <div key={payment.id} className="flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:bg-slate-50 transition">
                                        <div>
                                            <p className="text-sm font-medium text-emerald-600">{formatRupiah(payment.total_amount)}</p>
                                            <p className="text-xs text-slate-400">{formatDate(payment.payment_date)}</p>
                                        </div>
                                        <Badge color="info">{paymentMethodLabel(payment.payment_method)}</Badge>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-sm text-slate-400 italic text-center py-4">Belum ada pembayaran tercatat.</p>
                        )}
                    </div>
                </div>
            </div>
        </ResidentLayout>
    );
}
