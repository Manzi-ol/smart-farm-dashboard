"use client";

import { useEffect, useState } from "react";
import { SEED_PLOTS, addReading, alertFor, sortAlertsFirst, summarize } from "@/lib/logic";

function Spark({ values }) {
  const width = 180;
  const height = 46;
  const max = Math.max(...values, 50);
  const points = values
    .map((value, index) => {
      const x = (index / Math.max(values.length - 1, 1)) * width;
      const y = height - (value / max) * height;
      return x + "," + y;
    })
    .join(" ");
  return (
    <svg width="100%" height={height} viewBox={"0 0 " + width + " " + height} role="img" aria-label="Moisture trend">
      <polyline points={points} fill="none" stroke="#6ee7a0" strokeWidth="2" />
    </svg>
  );
}

export default function Page() {
  const [plots, setPlots] = useState(SEED_PLOTS);
  const [selected, setSelected] = useState(SEED_PLOTS[0].id);
  const [reading, setReading] = useState({ moisture: 30, temp: 29, rain: 3 });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem("farm-plots");
    if (raw) setPlots(JSON.parse(raw));
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem("farm-plots", JSON.stringify(plots));
  }, [plots, ready]);

  const stats = summarize(plots);
  const current = plots.find((plot) => plot.id === selected) || plots[0];

  function submit(event) {
    event.preventDefault();
    setPlots((items) => items.map((plot) => (plot.id === selected ? addReading(plot, reading) : plot)));
  }

  return (
    <div>
      <header className="top"><span className="brand">Smart Farm</span><nav><a href="#plots">Plots</a><a href="#reading">New reading</a></nav></header>
      <main className="wrap">
        <h1>Farm overview</h1>
        <p className="muted">Soil, heat and rain at a glance. Readings are stored in this browser.</p>
        <div className="grid">
          <div className="card stat"><span className="muted">Avg moisture</span><div className="n">{stats.moisture}%</div></div>
          <div className="card stat"><span className="muted">Avg temperature</span><div className="n">{stats.temp}C</div></div>
          <div className="card stat"><span className="muted">Avg rainfall</span><div className="n">{stats.rain}mm</div></div>
          <div className="card stat"><span className="muted">Plots needing action</span><div className="n" style={{ color: stats.alerts ? "#ff7b72" : "#6ee7a0" }}>{stats.alerts}</div></div>
        </div>

        <div className="grid" id="plots">
          {sortAlertsFirst(plots).map((plot) => {
            const alert = alertFor(plot);
            return (
              <div className="card" key={plot.id}>
                <div className="toolbar"><h2>{plot.name}</h2><span className={"badge " + (alert === "ok" ? "ok" : "bad")}>{alert}</span></div>
                <p className="muted">{plot.crop} - {plot.moisture}% moisture - {plot.temp}C - {plot.rain}mm rain</p>
                <div className="bar green"><span style={{ width: Math.min(plot.moisture, 100) + "%" }} /></div>
                <Spark values={plot.history} />
              </div>
            );
          })}
        </div>

        <div className="card" id="reading">
          <h2>Record a reading</h2>
          <form onSubmit={submit}>
            <div className="row">
              <div><label>Plot</label><select value={selected} onChange={(event) => setSelected(event.target.value)}>
                {plots.map((plot) => <option key={plot.id} value={plot.id}>{plot.name}</option>)}
              </select></div>
              <div><label>Moisture %</label><input type="number" value={reading.moisture} onChange={(event) => setReading({ ...reading, moisture: event.target.value })} /></div>
              <div><label>Temperature C</label><input type="number" value={reading.temp} onChange={(event) => setReading({ ...reading, temp: event.target.value })} /></div>
              <div><label>Rain mm</label><input type="number" value={reading.rain} onChange={(event) => setReading({ ...reading, rain: event.target.value })} /></div>
              <div><button type="submit">Save reading</button></div>
            </div>
          </form>
          <p className="muted" style={{ marginTop: 12 }}>Current plot: {current.name}. Dry below 25%, heat alert above 34C.</p>
        </div>
      </main>
      <footer>Project #83 - Built by Manzi</footer>
    </div>
  );
}
