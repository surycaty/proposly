
import { notFound } from "next/navigation";
import { dictionaries, type Locale } from "@/i18n/dictionaries";
import { LocaleDocument } from "@/components/layout/LocaleDocument";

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

    return (
        <>
            <LocaleDocument locale={locale as Locale} />
            {children}
        </>
    );
}
