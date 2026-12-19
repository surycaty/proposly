
import type { Dictionary, Locale } from "@/i18n/dictionaries";
import { StatCard } from "./StatCard";
import { companyConfig } from "@/config/company";
import { formatCurrency, formatDate } from "@/i18n/formatters";

interface DashboardProps {
    dictionary: Dictionary;
    locale: Locale;
}

export function Dashboard({
                              dictionary: t,
                              locale
                          }: DashboardProps) {

    const companyCurrency = companyConfig.currency;

    const proposals = [
        {
            customer: "Acme Serviços",
            number: "#PROP-001",
            date: "2026-12-12",
            amount: 2500,
            status: t.approvedStatus,
            statusClass: "approved",
        },
        {
            customer: "Tech Solutions",
            number: "#PROP-002",
            date: "2026-12-13",
            amount: 4800,
            status: t.pendingStatus,
            statusClass: "pending",
        },
        {
            customer: "Casa & Jardim",
            number: "#PROP-003",
            date: "2026-12-14",
            amount: 1200,
            status: t.rejectedStatus,
            statusClass: "rejected",
        },
    ];

    return (
        <main className="dashboard-content">
            <section className="page-heading">
                <div>
                    <h1>{t.welcome}</h1>
                    <p>{t.subtitle}</p>
                </div>

                <button className="primary-button">
                    + {t.newProposal}
                </button>
            </section>

            <section className="stats-grid">
                <StatCard
                    title={t.totalProposals}
                    value="48"
                    description="12% ↑"
                    icon="▤"
                    color="blue"
                />

                <StatCard
                    title={t.pending}
                    value="12"
                    description="Em análise"
                    icon="◷"
                    color="orange"
                />

                <StatCard
                    title={t.approved}
                    value="28"
                    description="58% do total"
                    icon="✓"
                    color="green"
                />

                <StatCard
                    title={t.rejected}
                    value="8"
                    description="17% do total"
                    icon="×"
                    color="red"
                />
            </section>

            <section className="proposals-card">
                <div className="section-heading">
                    <h2>{t.recentProposals}</h2>
                    <button className="text-button">{t.viewAll} →</button>
                </div>

                <div className="table-wrapper">
                    <table>
                        <thead>
                        <tr>
                            <th>{t.customer}</th>
                            <th>{t.date}</th>
                            <th>{t.amount}</th>
                            <th>{t.status}</th>
                        </tr>
                        </thead>

                        <tbody>
                        {proposals.map((proposal) => (
                            <tr key={proposal.number}>
                                <td>
                                    <strong>{proposal.customer}</strong>
                                    <small>{proposal.number}</small>
                                </td>
                                <td>{formatDate(proposal.date, locale)}</td>

                                <td>
                                    {formatCurrency(
                                        proposal.amount,
                                        locale,
                                        companyCurrency
                                    )}
                                </td>
                                <td>
                    <span className={`status ${proposal.statusClass}`}>
                      {proposal.status}
                    </span>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </main>
    );
}
