
import { notFound } from "next/navigation";
import { dictionaries, type Locale } from "@/i18n/dictionaries";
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
        <Dashboard
            dictionary={dictionary}
            locale={currentLocale}
        />
    );
}
