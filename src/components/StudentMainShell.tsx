"use client";

import { usePathname } from "next/navigation";
import { ReactNode } from "react";

/**
 * Gives My Notebook full-bleed viewport width & height so the multi-pane editor
 * spans the entire screen cleanly while standard pages keep comfortable padding.
 */
export default function StudentMainShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isFullBleed = pathname?.startsWith("/notebook");

  if (isFullBleed) {
    return (
      <main className="flex-1 min-w-0 h-[calc(100vh-6rem)] md:h-screen overflow-hidden flex flex-col bg-white">
        {children}
      </main>
    );
  }

  return (
    <main className="flex-grow min-w-0 p-5 md:p-8 lg:p-10 overflow-y-auto">
      {children}
    </main>
  );
}
