export default function StatCard({ title, value, subtitle, icon: Icon, color = 'royal', trend }) {
    const colorMap = {
        royal: 'from-royal-500 to-royal-700',
        peach: 'from-peach-400 to-peach-600',
        emerald: 'from-emerald-500 to-emerald-700',
        amber: 'from-amber-400 to-amber-600',
        red: 'from-red-500 to-red-700',
        sky: 'from-sky-500 to-sky-700',
    };

    return (
        <div className="card-premium group">
            <div className="flex items-start justify-between">
                <div className="space-y-1">
                    <p className="text-sm font-medium text-slate-500">{title}</p>
                    <p className="text-2xl font-bold text-slate-800">{value}</p>
                    {subtitle && <p className="text-xs text-slate-400">{subtitle}</p>}
                    {trend && (
                        <p className={`text-xs font-medium ${trend > 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}% dari bulan lalu
                        </p>
                    )}
                </div>
                {Icon && (
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${colorMap[color]} shadow-lg`}>
                        <Icon className="h-6 w-6 text-white" />
                    </div>
                )}
            </div>
        </div>
    );
}
