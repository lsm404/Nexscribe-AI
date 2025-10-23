import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

export const routing = defineRouting({
  // 支持的语言列表
  locales: ['zh-CN', 'en'],

  // 默认语言
  defaultLocale: 'zh-CN',

  // 路径名模式 - always 表示总是显示 locale 前缀
  localePrefix: 'always'
});

// 创建导航工具函数
export const { Link, redirect, usePathname, useRouter } =
  createNavigation(routing);

