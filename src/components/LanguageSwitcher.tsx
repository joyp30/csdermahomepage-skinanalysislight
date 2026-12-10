'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Globe } from 'lucide-react';
import { useState } from 'react';

export default function LanguageSwitcher() {
    const t = useTranslations('Index');
    const pathname = usePathname();
    const router = useRouter();
    const currentLocale = useLocale();

    const languages = [
        { code: 'ko', label: '한국어', sub: 'Korean' },
        { code: 'en', label: 'English', sub: 'English' },
        { code: 'zh', label: '中文', sub: 'Chinese' },
        { code: 'ja', label: '日本語', sub: 'Japanese' },
    ];

    const handleLanguageChange = (newLocale: string) => {
        const pathSegments = pathname.split('/');
        pathSegments[1] = newLocale;
        router.push(pathSegments.join('/'));
    };

    return (
        <div className="language-switcher">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button
                        variant="outline"
                        size="icon"
                        className="language-switcher-button"
                    >
                        <Globe className="language-switcher-icon" />
                        <span className="language-switcher-label">Select Language</span>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="language-switcher-menu">
                    {languages.map((lang) => (
                        <DropdownMenuItem
                            key={lang.code}
                            onClick={() => handleLanguageChange(lang.code)}
                            className={`language-switcher-item ${currentLocale === lang.code ? "is-active" : ""}`}
                        >
                            <span className="text-lg">{lang.label}</span>
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    );
}
