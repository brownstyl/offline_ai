// Chart tokens lifted from the validated reference palette (light surface).
// Series hues are assigned in fixed order and never cycled.
export const chart = {
  series: {
    blue: "#257de0",
    orange: "#f47230",
    aqua: "#00b894",
  },
  status: {
    good: "#0aac23",
    warning: "#fbb315",
    serious: "#f18a59",
    critical: "#dc3c3d",
  },
  surface: "#ffffff",
  grid: "#e7e7e7",
  axis: "#c2c2c2",
  text: "#191919",
  textSecondary: "#666666",
};

export const axisTick = {
  fill: chart.textSecondary,
  fontSize: 12,
};
