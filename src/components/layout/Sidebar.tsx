"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Dictionary, Locale } from "@/i18n/dictionaries";

interface SidebarProps {
    locale: Locale;
    dictionary: Dictionary;
}

export function Sidebar({ locale, dictionary }: SidebarProps) {
    const pathname = usePathname();

    const menuItems = [
        {
            id: "dashboard",
            label: dictionary.dashboard,
            icon: "▦",
            href: `/${locale}`,
        },
        {
            id: "proposals",
            label: dictionary.proposals,
            icon: "▤",
            href: `/${locale}/proposals`,
        },
        {
            id: "customers",
            label: dictionary.customers,
            icon: "♙",
            href: `/${locale}/customers`,
        },
        {
            id: "services",
            label: dictionary.services,
            icon: "◇",
            href: `/${locale}/services`,
        },
    ];

    return (
        <aside className="sidebar">
            <Link href={`/${locale}`} className="brand">
                <span className="brand-icon">P</span>
                <span>{dictionary.appName}</span>
            </Link>

            <div className="sidebar-label">MENU</div>

            <nav className="sidebar-nav">
                {menuItems.map((item) => {
                    const normalizedPath = pathname.replace(/\/$/, "");

                    const isActive =
                        item.id === "dashboard"
                            ? normalizedPath === item.href
                            : normalizedPath === item.href ||
                            normalizedPath.startsWith(`${item.href}/`);

                    return (
                        <Link
                            key={item.id}
                            href={item.href}
                            className={`nav-item ${isActive ? "active" : ""}`}
                        >
                            <span className="nav-icon">{item.icon}</span>
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            <div className="sidebar-bottom">
                <Link href={`/${locale}/settings`} className="nav-item">
                    <span className="nav-icon">⚙</span>
                    {dictionary.settings}
                </Link>

                <div className="profile">
                    <div className="avatar">PS</div>
                    <div>
                        <strong>Proposly Admin</strong>
                        <small>Administrador</small>
                    </div>
                </div>
            </div>
        </aside>
    );
}
