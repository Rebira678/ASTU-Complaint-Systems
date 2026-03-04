export function LoadingSkeleton({ count = 3, type = 'card' }) {
    if (type === 'table') {
        return (
            <div className="space-y-3">
                {Array.from({ length: count }).map((_, i) => (
                    <div key={i} className="flex gap-4 p-4 card border-zinc-800">
                        <div className="skeleton h-4 w-1/4" />
                        <div className="skeleton h-4 w-1/3" />
                        <div className="skeleton h-4 w-1/6" />
                        <div className="skeleton h-4 w-1/6" />
                    </div>
                ))}
            </div>
        )
    }

    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: count }).map((_, i) => (
                <div key={i} className="card p-6 space-y-4 border-zinc-800">
                    <div className="skeleton h-6 w-3/4" />
                    <div className="skeleton h-4 w-full" />
                    <div className="skeleton h-4 w-2/3" />
                    <div className="flex justify-between pt-2">
                        <div className="skeleton h-5 w-20 rounded-full" />
                        <div className="skeleton h-4 w-16" />
                    </div>
                </div>
            ))}
        </div>
    )
}

export function StatusBadge({ status }) {
    const className = status === 'Resolved' ? 'status-resolved'
        : status === 'In Progress' ? 'status-in-progress'
            : status === 'Pending Student Verification' ? 'status-pending-verification'
                : 'status-open'

    return <span className={className}>{status}</span>
}

export function EmptyState({ icon: Icon, title, description, action }) {
    return (
        <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
            <div className="w-20 h-20 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-6">
                {Icon && <Icon className="w-10 h-10 text-zinc-600" />}
            </div>
            <h3 className="text-xl font-bold text-zinc-200 mb-2 uppercase tracking-tight">{title}</h3>
            {description && <p className="text-sm text-zinc-500 mb-8 max-w-sm font-medium">{description}</p>}
            {action}
        </div>
    )
}

export function PageHeader({ title, subtitle, action }) {
    return (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8 mt-2">
            <div className="space-y-1">
                <h1 className="text-4xl font-extrabold text-zinc-100 tracking-tighter uppercase sm:text-5xl">{title}</h1>
                {subtitle && <p className="text-xs font-bold text-zinc-500 uppercase tracking-[0.2em] ml-1">{subtitle}</p>}
            </div>
            {action && <div className="flex-shrink-0">{action}</div>}
        </div>
    )
}
