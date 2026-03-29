export default function EmptyState({ icon: Icon, title, description, action }) {
    return (
        <div className="flex flex-col items-center justify-center py-16 text-center">
            {Icon && (
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 mb-4">
                    <Icon className="h-8 w-8 text-slate-400" />
                </div>
            )}
            <h3 className="text-lg font-semibold text-slate-700">{title}</h3>
            <p className="mt-1 text-sm text-slate-500 max-w-sm">{description}</p>
            {action && <div className="mt-6">{action}</div>}
        </div>
    );
}
