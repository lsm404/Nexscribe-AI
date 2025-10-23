import { updateSession } from "@/lib/supabase/middleware";
import createIntlMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { type NextRequest, NextResponse } from "next/server";

// 创建国际化中间件
const intlMiddleware = createIntlMiddleware(routing);

export async function middleware(request: NextRequest) {
  // 1. 先处理国际化路由
  const intlResponse = intlMiddleware(request);
  
  // 2. 如果是重定向（如添加 locale 前缀），直接返回
  if (intlResponse.status === 307 || intlResponse.status === 308) {
    return intlResponse;
  }
  
  // 3. 处理 Supabase 会话更新
  // 需要传递 intlResponse 的内容到 supabase 中间件
  const response = await updateSession(request);
  
  // 4. 如果 intl 设置了 headers/cookies，保留它们
  if (intlResponse.headers) {
    intlResponse.headers.forEach((value, key) => {
      response.headers.set(key, value);
    });
  }
  
  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - images - .svg, .png, .jpg, .jpeg, .gif, .webp
     * Feel free to modify this pattern to include more paths.
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};

