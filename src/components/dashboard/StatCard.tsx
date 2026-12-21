
interface StatCardProps {
    title: string;
    value: string;
    description: string;
    icon: string;
    color: string;
}

export function StatCard({
                             title,
                             value,
                             description,
                             icon,
                             color,
                         }: StatCardProps) {
    return (
        <article className="stat-card">
            <div className="stat-card-top">
                <span>{title}</span>
                <span className={`stat-icon ${color}`}>{icon}</span>
            </div>

            <strong className="stat-value">{value}</strong>
            <span className="stat-description">{description}</span>
        </article>
    );
}
