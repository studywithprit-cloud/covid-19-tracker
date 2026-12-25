// Fictional weekly case counts for a self-contained chart exercise.
export const series = {
  North: [45, 52, 78, 80, 64, 50, 34, 26],
  Central: [32, 44, 41, 38, 25, 22, 26, 31],
  South: [18, 21, 29, 46, 54, 33, 25, 20],
};
export const regions = Object.keys(series);
export function weekly(region) {
  if (region !== "All") return series[region];
  return series.North.map((_, i) => regions.reduce((sum, r) => sum + series[r][i], 0));
}
export function summary(values) {
  const latest = values[values.length - 1];
  return [latest, latest - values[values.length - 2], values.reduce((a,b) => a+b,0)];
}
