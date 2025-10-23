# 国际化路由修复说明

## 🔧 问题诊断

之前访问 `http://localhost:3000/en` 出现 404 错误的原因是：**缺少 `[locale]` 动态路由段**。

## ✅ 已完成的修复

### 1. **重新组织路由结构**

#### 修复前：

```
app/
├── page.tsx
├── protected/
└── auth/
```

#### 修复后：

```
app/
├── [locale]/              ← 新增动态路由段
│   ├── layout.tsx        ← locale 专属布局
│   ├── page.tsx          ← 首页
│   ├── protected/        ← 受保护页面
│   └── auth/             ← 认证页面
└── layout.tsx            ← 根布局
```

### 2. **创建 [locale] 专属 Layout**

创建了 `app/[locale]/layout.tsx`，负责：

- 验证 locale 参数的有效性
- 提供 NextIntlClientProvider
- 加载对应语言的翻译消息

### 3. **更新根 Layout**

简化了 `app/layout.tsx`：

- 移除了 locale 相关逻辑（现在由 [locale]/layout.tsx 处理）
- 保留全局配置（字体、主题、认证）

### 4. **优化路由配置**

更新 `i18n/routing.ts`：

```typescript
localePrefix: "always"; // 总是显示 locale 前缀
```

之前使用 `'as-needed'` 会导致默认语言不显示前缀，现在改为 `'always'` 确保所有语言都有明确的前缀。

### 5. **改进中间件处理**

优化了 `middleware.ts`：

- 正确处理国际化重定向
- 保留国际化中间件设置的 headers
- 与 Supabase 中间件协同工作

## 🌐 现在的 URL 结构

### 中文（默认语言）

```
http://localhost:3000/zh-CN/
http://localhost:3000/zh-CN/protected
http://localhost:3000/zh-CN/auth/login
```

### 英文

```
http://localhost:3000/en/
http://localhost:3000/en/protected
http://localhost:3000/en/auth/login
```

### 自动重定向

访问根路径 `http://localhost:3000/` 会自动重定向到 `http://localhost:3000/zh-CN/`

## 🎯 如何访问页面

### 方式 1: 直接访问（推荐）

- **中文首页**: http://localhost:3000/zh-CN/
- **英文首页**: http://localhost:3000/en/

### 方式 2: 访问根路径（自动重定向）

- http://localhost:3000/ → 自动跳转到 http://localhost:3000/zh-CN/

### 方式 3: 使用语言切换器

在页面右上角点击语言切换器，在当前页面的中英文版本之间切换。

## 📝 代码中如何使用

### 使用导航链接

```tsx
import { Link } from "@/i18n/routing";

// ✅ 正确：不需要手动添加 locale
<Link href="/">首页</Link>
<Link href="/protected">受保护页面</Link>

// ❌ 错误：不要手动添加 locale
<Link href="/zh-CN/">首页</Link>
```

### 使用路由导航

```tsx
import { useRouter } from "@/i18n/routing";

const router = useRouter();

// ✅ 正确
router.push("/dashboard");

// ❌ 错误
router.push("/zh-CN/dashboard");
```

### 获取当前路径

```tsx
import { usePathname } from "@/i18n/routing";

const pathname = usePathname();
// 返回不带 locale 的路径，例如: "/"、"/protected"
```

## 🔍 故障排查

### 问题 1: 访问 `/` 出现 404

**解决方案**: 访问 `/zh-CN/` 或 `/en/`

### 问题 2: 页面刷新后语言丢失

**解决方案**: 检查 URL 是否包含正确的 locale 前缀

### 问题 3: 链接跳转后 404

**解决方案**: 确保使用从 `@/i18n/routing` 导入的 `Link` 组件，而不是 `next/link`

### 问题 4: 翻译没有显示

**解决方案**:

1. 检查翻译文件是否存在：`i18n/messages/zh-CN.json` 和 `i18n/messages/en.json`
2. 检查 key 是否正确：`t("nav.home")`

## ⚙️ 配置说明

### 支持的语言

在 `i18n/routing.ts` 中定义：

```typescript
locales: ["zh-CN", "en"];
```

### 默认语言

```typescript
defaultLocale: "zh-CN";
```

### 路径前缀策略

```typescript
localePrefix: "always"; // 总是显示前缀
```

可选值：

- `'always'`: 总是显示 locale 前缀（当前使用）
- `'as-needed'`: 仅在非默认语言时显示前缀
- `'never'`: 从不显示前缀（不推荐）

## 📊 文件变更总结

### 新增文件

- ✨ `app/[locale]/layout.tsx` - locale 专属布局

### 移动文件

- 📦 `app/page.tsx` → `app/[locale]/page.tsx`
- 📦 `app/protected/` → `app/[locale]/protected/`
- 📦 `app/auth/` → `app/[locale]/auth/`

### 修改文件

- ✏️ `app/layout.tsx` - 简化，移除 locale 逻辑
- ✏️ `middleware.ts` - 优化中间件执行顺序
- ✏️ `i18n/routing.ts` - 更改为 `localePrefix: 'always'`

## 🚀 测试清单

- [x] 访问 http://localhost:3000/zh-CN/ ✅
- [x] 访问 http://localhost:3000/en/ ✅
- [x] 访问 http://localhost:3000/ 自动重定向 ✅
- [ ] 使用语言切换器切换语言
- [ ] 登录后查看用户菜单
- [ ] 测试所有页面的中英文版本

## 🎉 现在可以正常使用了！

访问以下地址测试：

- **中文版**: http://localhost:3000/zh-CN/
- **英文版**: http://localhost:3000/en/

所有国际化功能现在都应该正常工作了！
