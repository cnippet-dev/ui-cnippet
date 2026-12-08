import { CommandMenu } from "@/components/command-menu";
import { appConfig } from "@/lib/config";
import { source } from "@/lib/source";
import { SiteHeaderClient } from "./site-header-client";

export function SiteHeader({
  flush = false,
  placement = "chrome",
}: {
  flush?: boolean;
  placement?: "chrome" | "canvas";
}) {
  return (
    <SiteHeaderClient
      flush={flush}
      placement={placement}
      search={
        <CommandMenu navItems={appConfig.navItems} tree={source.pageTree} />
      }
    />
  );
}
