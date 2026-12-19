
import { notFound } from "next/navigation";
import { dictionaries, type Locale } from "@/i18n/dictionaries";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { Dashboard } from "@/components/dashboard/Dashboard";

interface PageProps {
    params: Promise<{ locale: string }>;
}

export default async function Home({ params }: PageProps) {
    const { locale } = await params;

    if (!Object.hasOwn(dictionaries, locale)) {
        notFound();
    }

    const currentLocale = locale as Locale;
    const dictionary = dictionaries[currentLocale];

    return (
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

                <Dashboard
                    dictionary={dictionary}
                    locale={currentLocale}
                />
            </div>
        </div>
    );
}
