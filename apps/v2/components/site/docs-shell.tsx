import type { ReactNode } from "react";
import { CONTAINER } from "@/components/signal/section";
import { cn } from "@/lib/utils";
import { SiteHeader } from "./site-header";

/**
 * One flat page: the header, then a centred row where the page renders its
 * sidebar, article and table of contents side by side. No chrome, no canvas
 * box; the header shares the row's container so the brand lines up with the
 * sidebar.
 */
export function DocsShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col bg-background [--container:90rem]">
      <SiteHeader flush placement="canvas" />
      <div className={cn(CONTAINER, "flex flex-1")}>{children}</div>
    </div>
  );
}
