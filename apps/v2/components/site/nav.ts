export type NavLink = {
  description?: string;
  href: string;
  label: string;
};

export type NavGroup = { items: NavLink[]; label: string; match: string[] };

export type NavItem = NavGroup | (NavLink & { match: string[] });

export const NAV_ITEMS: NavItem[] = [
  // Product switcher: the same three entries on UI, Blocks and Dashboard.
  {
    items: [
      {
        description: "The component library everything is built on",
        href: "/",
        label: "Cnippet UI",
      },
      {
        description: "Copy-paste marketing and app blocks",
        href: "https://blocks.cnippet.dev",
        label: "Cnippet Blocks",
      },
      {
        description: "Complete admin screens built on Cnippet UI",
        href: "https://dashboard.cnippet.dev",
        label: "Cnippet Dashboard",
      },
    ],
    label: "Cnippet",
    match: [],
  },
  {
    items: [
      {
        description: "Copy-paste component variants",
        href: "/explore?section=core",
        label: "Components",
      },
      {
        description: "Text and scroll animations",
        href: "/explore?section=text-animations",
        label: "Motion",
      },
      {
        description: "Chart components with live examples",
        href: "/explore?section=charts",
        label: "Charts",
      },
    ],
    label: "Explore",
    match: ["/explore"],
  },
  {
    items: [
      {
        description: "Introduction, install, theming",
        href: "/docs/introduction",
        label: "Guides",
      },
      {
        description: "API reference for every component",
        href: "/ui/actions/button",
        label: "Core components",
      },
      {
        description: "API reference for motion variants",
        href: "/motion/text-animations/text-reveal",
        label: "Motion components",
      },
      {
        description: "Recharts primitive and chart components",
        href: "/charts/foundation/chart",
        label: "Charts",
      },
    ],
    label: "Docs",
    match: ["/docs", "/ui", "/motion", "/charts"],
  },
  { href: "/themes", label: "Themes", match: ["/themes"] },
  { href: "/playground", label: "Playground", match: ["/playground"] },
];

export const GITHUB_URL = "https://github.com/cnippet-dev/ui-cnippet";

/** Sibling sites open in a new tab. */
export function externalProps(href: string) {
  return href.startsWith("http")
    ? ({ rel: "noreferrer", target: "_blank" } as const)
    : {};
}

export function isActive(pathname: string, match: string[]) {
  return match.some((m) => pathname === m || pathname.startsWith(`${m}/`));
}
