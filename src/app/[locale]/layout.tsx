
import { notFound } from "next/navigation";
import { dictionaries, type Locale } from "@/i18n/dictionaries";
import { LocaleDocument } from "@/components/layout/LocaleDocument";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";

interface LocaleLayoutProps {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({
                                               children,
                                               params,
                                           }: LocaleLayoutProps) {
    const { locale } = await params;

    if (!Object.hasOwn(dictionaries, locale)) {
        notFound();
    }

    const currentLocale = locale as Locale;
    const dictionary = dictionaries[currentLocale];

    return (
        <>
            <LocaleDocument locale={currentLocale} />

            <div className="app-shell">
                <Sidebar
                    locale={currentLocale}
                    dictionary={dictionary}
                />

                <div className="main-area">
                    <Header
                        locale={currentLocale}
                        dictionary={dictionary}
                    />

                    {children}
                </div>
            </div>
        </>
    );
}
