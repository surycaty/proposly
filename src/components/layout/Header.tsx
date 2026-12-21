"use client";

import Link from "next/link";

import { usePathname } from "next/navigation";
import type { Dictionary, Locale } from "@/i18n/dictionaries";

interface HeaderProps {
    locale: Locale;
    dictionary: Dictionary;
}

export function Header({ locale, dictionary }: HeaderProps) {

    const pathname = usePathname();

    function getLanguagePath(language: Locale) {
        const segments = pathname.split("/");

        segments[1] = language;

        return segments.join("/");
    }

    return (
        <header className="header">
            <div className="search-box">
                <span>⌕</span>
                <input
                    type="search"
                    placeholder={dictionary.search}
                    aria-label={dictionary.search}
                />
            </div>

            <div className="header-actions">
                <nav className="language-selector" aria-label="Language">
                    {(["pt-BR", "es-ES", "en"] as const).map((language) => (
                        <Link
                            key={language}
                            href={getLanguagePath(language)}
                            className={locale === language ? "selected" : ""}
                            hrefLang={language}
                            aria-current={locale === language ? "page" : undefined}
                        >
                            {language}
                        </Link>
                    ))}
                </nav>

                <div className="header-avatar">PS</div>
            </div>
        </header>
    );
}
