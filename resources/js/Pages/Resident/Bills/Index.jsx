import { Head, router } from '@inertiajs/react';
import ResidentLayout from '../../../Layouts/ResidentLayout';
import Pagination from '../../../Components/Pagination';
import Badge from '../../../Components/Badge';
import EmptyState from '../../../Components/EmptyState';
import { formatRupiah, getMonthName, billTypeLabel, billStatusInfo } from '../../../Utils/helpers';
import { Receipt, Filter } from 'lucide-react';
import { useState } from 'react';

export default function Index({ bills, filters, years }) {
    const [year, setYear] = useState(filters?.year || new Date().getFullYear());
    const [status, setStatus] = useState(filters?.status || '');

    function handleFilter(e) {
        e.preventDefault();
        router.get('/resident/bills', { year, status }, { preserveState: true, replace: true });
    }

    function handleReset() {
        setYear(new Date().getFullYear());
        setStatus('');
        router.get('/resident/bills', {}, { preserveState: true, replace: true });
    }

    return (
        <ResidentLayout title="Tagihan Saya">
            <Head title="Tagihan Saya" />

            <div className="space-y-4">
                <div className="card">
                    <form onSubmit={handleFilter} className="flex flex-col sm:flex-row gap-3">
                        <select value={year} onChange={e => setYear(e.target.value)} className="input-field sm:w-28">
                            {(years || [new Date().getFullYear()]).map(y => <option key={y} value={y}>{y}</option>)}
                        </select>
                        <select value={status} onChange={e => setStatus(e.target.value)} className="input-field sm:w-40">
                            <option value="">Semua Status</option>
                            <option value="unpaid">Belum Bayar</option>
                            <option value="paid">Lunas</option>
                            <option value="partial">Sebagian</option>
                        </select>
                        <button type="submit" className="btn-primary flex items-center gap-2"><Filter className="h-4 w-4" />Filter</button>
                        <button type="button" onClick={handleReset} className="btn-secondary">Reset</button>
                    </form>
                </div>

                {bills?.data?.length > 0 ? (
                    <div className="space-y-3">
                        {bills.data.map(bill => {
                            const si = billStatusInfo(bill.status);
                            const remaining = bill.amount - bill.paid_amount;
                            return (
                                <div key={bill.id} className="card hover:shadow-md transition-shadow">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${bill.bill_type === 'security' ? 'bg-royal-100 text-royal-600' : 'bg-peach-100 text-peach-600'}`}>
                                                <Receipt className="h-5 w-5" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-slate-800">{billTypeLabel(bill.bill_type)}</p>
                                                <p className="text-xs text-slate-400">{getMonthName(bill.bill_month)} {bill.bill_year}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-bold text-slate-800">{formatRupiah(bill.amount)}</p>
                                            {remaining > 0 && remaining < bill.amount && (
                                                <p className="text-xs text-red-400">Sisa: {formatRupiah(remaining)}</p>
                                            )}
                                            <Badge color={si.color}>{si.label}</Badge>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                        {bills.last_page > 1 && <Pagination links={bills} />}
                    </div>
                ) : (
                    <EmptyState icon={Receipt} title="Belum ada tagihan" description="Tagihan Anda akan muncul di sini." />
                )}
            </div>
        </ResidentLayout>
    );
}
