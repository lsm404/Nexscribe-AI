"use client";

import { useLocale } from "next-intl";
import { useTransition } from "react";
import { ChevronDownIcon, CheckIcon } from "lucide-react";
import { Link, usePathname } from "@/i18n/routing";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

// 语言配置列表
const languages = [
  { code: "zh-CN", name: "中文", flag: "🇨🇳", shortName: "中" },
  { code: "en", name: "English", flag: "🇺🇸", shortName: "EN" },
] as const;

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  // 获取当前语言配置
  const currentLanguage = languages.find(lang => lang.code === locale) || languages[0];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          disabled={isPending}
        >
          <span className="text-lg">{currentLanguage.flag}</span>
          <span className="hidden sm:inline">{currentLanguage.name}</span>
          <span className="sm:hidden font-bold">{currentLanguage.shortName}</span>
          <ChevronDownIcon className="w-4 h-4" />
        </button>
      </DropdownMenuTrigger>
      
      <DropdownMenuContent align="end" className="w-[180px]">
        {languages.map((language) => (
          <DropdownMenuItem key={language.code} asChild>
            <Link
              href={pathname}
              locale={language.code}
              className="flex items-center gap-3 cursor-pointer w-full"
              onClick={() => startTransition(() => {})}
            >
              <span className="text-lg">{language.flag}</span>
              <span className="flex-1">{language.name}</span>
              {locale === language.code && (
                <CheckIcon className="w-4 h-4 text-blue-600" />
              )}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

