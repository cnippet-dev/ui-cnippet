import { charts } from "@/registry/registry-charts";
import { motionComponents } from "@/registry/registry-motion";
import { ui } from "@/registry/registry-ui";

// Derived from the registry so site copy never drifts from what ships.
// `ui` also holds the "ui" bundle item that installs everything; it isn't a component.
const core = ui.filter((item) => item.name !== "ui").length;
const motion = motionComponents.length;
const chartCount = charts.length;

export const COUNTS = {
  charts: chartCount,
  core,
  motion,
  total: core + motion + chartCount,
};

/** "164 components (69 core · 51 motion · 44 charts)" */
export const COUNTS_LINE = `${COUNTS.total} components (${core} core · ${motion} motion · ${chartCount} charts)`;
