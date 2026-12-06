export const SEED_PLOTS = [
  { id: "A1", name: "Maize - A1", crop: "Maize", moisture: 22, temp: 31, rain: 2, history: [30, 27, 25, 22] },
  { id: "A2", name: "Beans - A2", crop: "Beans", moisture: 38, temp: 28, rain: 6, history: [41, 40, 39, 38] },
  { id: "B1", name: "Tomatoes - B1", crop: "Tomatoes", moisture: 27, temp: 36, rain: 1, history: [31, 30, 28, 27] },
  { id: "B2", name: "Cabbage - B2", crop: "Cabbage", moisture: 44, temp: 26, rain: 9, history: [46, 45, 45, 44] }
];

export function alertFor(plot) {
  if (plot.moisture < 25) return "dry";
  if (plot.temp > 34) return "hot";
  if (plot.rain < 2 && plot.moisture < 30) return "needs water";
  return "ok";
}

export function average(plots, key) {
  if (!plots.length) return 0;
  return Math.round((plots.reduce((total, plot) => total + Number(plot[key] || 0), 0) / plots.length) * 10) / 10;
}

export function summarize(plots) {
  return {
    moisture: average(plots, "moisture"),
    temp: average(plots, "temp"),
    rain: average(plots, "rain"),
    alerts: plots.filter((plot) => alertFor(plot) !== "ok").length
  };
}

export function addReading(plot, reading) {
  return {
    ...plot,
    moisture: Number(reading.moisture),
    temp: Number(reading.temp),
    rain: Number(reading.rain),
    history: [...plot.history, Number(reading.moisture)].slice(-12)
  };
}

export function sortAlertsFirst(plots) {
  return [...plots].sort((a, b) => (alertFor(a) === "ok") - (alertFor(b) === "ok"));
}
