
"use client";

import { useEffect } from "react";
import type { Locale } from "@/i18n/dictionaries";

interface LocaleDocumentProps {
    locale: Locale;
}

export function LocaleDocument({
                                   locale,
                               }: LocaleDocumentProps) {
    useEffect(() => {
        document.documentElement.lang = locale;
    }, [locale]);

    return null;
}
