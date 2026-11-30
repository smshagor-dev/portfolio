"use client";

import { usePathname } from "next/navigation";
import AdCodeSlot from "./ad-code-slot";

function isAdminPath(pathname) {
  return pathname === "/admin" || pathname.startsWith("/admin/") || pathname === "/login/admin";
}

function isChatPath(pathname) {
  return pathname === "/chat" || pathname.startsWith("/chat/");
}

export default function LayoutShell({
  children,
  navbar,
  footer,
  scrollToTop,
  pageTopAdCode,
  pageBottomAdCode,
}) {
  const pathname = usePathname();
  const hidePublicChrome = isAdminPath(pathname);
  const isChatRoute = isChatPath(pathname);

  if (hidePublicChrome) {
    return (
      <main className="min-h-screen bg-[#09111f] text-white">
        {children}
      </main>
    );
  }

  if (isChatRoute) {
    return (
      <div className="flex h-dvh flex-col overflow-hidden bg-[#0d1224] text-white">
        <div className="relative z-10 mx-auto w-full shrink-0 px-4 sm:px-6 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem]">
          {navbar}
        </div>
        <main className="relative mx-auto flex min-h-0 w-full flex-1 flex-col overflow-hidden px-0 text-white lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem]">
          <div className="flex min-h-0 flex-1 flex-col [&>*]:flex [&>*]:min-h-0 [&>*]:flex-1 [&>*]:flex-col">
            {children}
          </div>
        </main>
        <div className="shrink-0 overflow-hidden [&_>div]:border-t-[#2c3145] [&_>div>div]:px-4 [&_>div>div]:py-3 sm:[&_>div>div]:px-6 sm:[&_>div>div]:py-3">
          {footer}
        </div>
      </div>
    );
  }

  return (
    <div className="portfolio-public">
      <div className="portfolio-ambient" aria-hidden="true">
        <span className="portfolio-ambient-orb portfolio-ambient-orb-one" />
        <span className="portfolio-ambient-orb portfolio-ambient-orb-two" />
        <span className="portfolio-ambient-orb portfolio-ambient-orb-three" />
        <span className="portfolio-ambient-grid" />
      </div>
      <a className="portfolio-skip-link" href="#portfolio-main">Skip to content</a>
      <main id="portfolio-main" className="portfolio-public-main relative mx-auto min-h-screen w-full text-white">
        {navbar}
        <AdCodeSlot
          code={pageTopAdCode}
          label="Sponsored"
          className="mt-6"
        />
        {children}
        <AdCodeSlot
          code={pageBottomAdCode}
          label="Sponsored"
          className="mt-10"
        />
        {scrollToTop}
      </main>
      {footer}
    </div>
  );
}
