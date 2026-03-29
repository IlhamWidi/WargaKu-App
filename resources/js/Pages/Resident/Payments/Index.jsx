import { Head } from '@inertiajs/react';
import ResidentLayout from '../../../Layouts/ResidentLayout';
import Pagination from '../../../Components/Pagination';
import Badge from '../../../Components/Badge';
import EmptyState from '../../../Components/EmptyState';
import { formatRupiah, formatDate, paymentMethodLabel, getMonthName, billTypeLabel } from '../../../Utils/helpers';
import { CreditCard } from 'lucide-react';

export default function Index({ payments }) {
    return (
        <ResidentLayout title="Riwayat Pembayaran">
            <Head title="Riwayat Pembayaran" />

            <div className="space-y-4">
                {payments?.data?.length > 0 ? (
                    <div className="space-y-4">
                        {payments.data.map(payment => (
                            <div key={payment.id} className="card hover:shadow-md transition-shadow">
                                <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                                            <CreditCard className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-emerald-600">{formatRupiah(payment.total_amount)}</p>
                                            <p className="text-xs text-slate-400">{formatDate(payment.payment_date)}</p>
                                        </div>
                                    </div>
                                    <Badge color={payment.payment_method === 'cash' ? 'info' : 'royal'}>
                                        {paymentMethodLabel(payment.payment_method)}
                                    </Badge>
                                </div>

                                {payment.details?.length > 0 && (
                                    <div className="mt-3 pt-3 border-t border-slate-100 space-y-1">
                                        {payment.details.map(d => (
                                            <div key={d.id} className="flex justify-between text-xs text-slate-500">
                                                <span>
                                                    {d.bill ? `${billTypeLabel(d.bill.bill_type)} - ${getMonthName(d.bill.bill_month)} ${d.bill.bill_year}` : 'Tagihan'}
                                                </span>
                                                <span className="font-medium text-slate-600">{formatRupiah(d.amount)}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                        {payments.last_page > 1 && <Pagination links={payments} />}
                    </div>
                ) : (
                    <EmptyState icon={CreditCard} title="Belum ada pembayaran" description="Riwayat pembayaran Anda akan muncul di sini." />
                )}
            </div>
        </ResidentLayout>
    );
}
