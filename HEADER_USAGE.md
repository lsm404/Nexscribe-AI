# Header 组件使用说明

## ✅ 已完成的工作

已成功将 reelscribe-fe 项目的头部组件迁移到 my-app 项目中，包括：

1. ✅ 安装并配置 `next-intl` 国际化
2. ✅ 创建国际化路由结构
3. ✅ 创建中英文翻译文件
4. ✅ 创建 `AuthContext` 认证上下文
5. ✅ 创建 `LanguageSwitcher` 语言切换组件
6. ✅ 创建 `Header` 头部组件

## 📁 新增文件结构

```
my-app/
├── i18n/
│   ├── request.ts              # next-intl 配置入口
│   ├── routing.ts              # 路由配置和导航工具
│   └── messages/               # 翻译文件
│       ├── en.json            # 英文翻译
│       └── zh-CN.json         # 中文翻译
├── contexts/
│   └── AuthContext.tsx        # 认证上下文
└── components/
    ├── Header.tsx             # 头部组件
    └── LanguageSwitcher.tsx   # 语言切换组件
```

## 🚀 如何使用

### 步骤 1: 更新根布局（Root Layout）

需要在 `app/layout.tsx` 中包裹 `NextIntlClientProvider` 和 `AuthProvider`：

```tsx
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import { AuthProvider } from "@/contexts/AuthContext";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider messages={messages}>
          <AuthProvider>{children}</AuthProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
```

### 步骤 2: 在页面中使用 Header 组件

在任何页面中直接导入使用：

```tsx
import Header from "@/components/Header";

export default function Page() {
  return (
    <>
      <Header />
      <main>{/* 你的页面内容 */}</main>
    </>
  );
}
```

### 步骤 3: 配置中间件（Middleware）

更新 `middleware.ts` 以支持国际化路由：

```typescript
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Match only internationalized pathnames
  matcher: ["/", "/(zh-CN|en)/:path*"],
};
```

## 🎨 组件功能

### Header 组件功能

- ✅ **响应式设计**：支持桌面端和移动端
- ✅ **国际化**：支持中文/英文切换
- ✅ **用户认证状态**：
  - 未登录：显示登录/注册按钮
  - 已登录：显示用户头像和下拉菜单
- ✅ **导航菜单**：首页、定价、常见问题、博客
- ✅ **用户下拉菜单**：仪表板、升级、设置、登出
- ✅ **移动端菜单**：响应式汉堡菜单

### LanguageSwitcher 组件功能

- ✅ 支持中文（🇨🇳）和英文（🇺🇸）
- ✅ 带国旗图标的下拉菜单
- ✅ 切换语言时保持当前路由
- ✅ 移动端友好（显示缩写）

### AuthContext 功能

- ✅ 全局认证状态管理
- ✅ 监听 Supabase 认证状态变化
- ✅ 提供 `useAuth()` Hook
- ✅ 加载状态管理

## 📝 自定义配置

### 添加更多语言

在 `i18n/routing.ts` 中添加语言：

```typescript
export const routing = defineRouting({
  locales: ["zh-CN", "en", "es", "fr"], // 添加更多语言
  defaultLocale: "zh-CN",
  localePrefix: "as-needed",
});
```

然后在 `i18n/messages/` 目录下创建对应的翻译文件。

### 修改导航菜单

在 `components/Header.tsx` 中修改 `navItems` 数组：

```typescript
const navItems = [
  { key: "home", href: "/" },
  { key: "pricing", href: "/pricing" },
  { key: "faqs", href: "/faqs" },
  { key: "blog", href: "/blog" },
  // 添加更多导航项
];
```

### 自定义品牌样式

修改 Header 组件中的 Logo 部分：

```tsx
<div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg">
  <span className="text-white text-sm font-bold">M</span>
</div>
```

## 🎯 注意事项

1. **环境变量**：确保配置了 Supabase 环境变量

   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

2. **路由结构**：如果使用国际化路由，页面路径需要包含 locale 前缀

   - 例如：`/zh-CN/dashboard` 或 `/en/dashboard`

3. **翻译 Key**：添加新文本时，记得在两个语言文件中都添加对应的翻译

4. **Supabase 客户端**：Header 使用客户端 Supabase 实例（`createClient()` from `@/lib/supabase/client`）

## 🔧 故障排查

### 问题：语言切换不生效

确保中间件配置正确，并且 matcher 包含了所有国际化路由。

### 问题：认证状态不更新

检查 `AuthProvider` 是否正确包裹了应用根组件。

### 问题：翻译显示 key 而不是文本

检查翻译文件路径和 key 是否匹配，确保 `NextIntlClientProvider` 正确配置。

## 📚 相关文档

- [next-intl 文档](https://next-intl-docs.vercel.app/)
- [Supabase Auth 文档](https://supabase.com/docs/guides/auth)
- [shadcn/ui 组件](https://ui.shadcn.com/)

---

**享受你的新头部组件！** 🎉
