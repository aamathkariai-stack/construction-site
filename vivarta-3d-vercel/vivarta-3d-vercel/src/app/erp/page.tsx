"use client";

import { DEMO_PROJECTS } from "@/lib/db";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from "recharts";

const SCURVE_DATA = [
  { quarter: "Q1", PV: 32.4, EV: 30.1, AC: 28.5 },
  { quarter: "Q2", PV: 68.2, EV: 64.5, AC: 61.8 },
  { quarter: "Q3", PV: 104.8, EV: 98.4, AC: 96.2 },
  { quarter: "Q4", PV: 118.4, EV: 114.8, AC: 112.4 },
];

export default function ErpPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <span className="text-xs font-bold uppercase tracking-widest text-gold-500">Phase 5 &amp; 6 • Integrated Operational ERP</span>
      <h1 className="mt-1 text-3xl font-extrabold text-white">Executive Management &amp; Operations Dashboard</h1>

      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-white/10 bg-[#0A0F1D] p-4">
          <div className="text-[11px] text-gray-400">FY Revenue (Demo)</div>
          <div className="mt-1 text-2xl font-extrabold text-gold-500">₹148.50 Cr</div>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#0A0F1D] p-4">
          <div className="text-[11px] text-gray-400">Active Procurement POs</div>
          <div className="mt-1 text-2xl font-extrabold text-white">₹64.20 Cr</div>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#0A0F1D] p-4">
          <div className="text-[11px] text-gray-400">Warehouse Inventory</div>
          <div className="mt-1 text-2xl font-extrabold text-white">₹18.40 Cr</div>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#0A0F1D] p-4">
          <div className="text-[11px] text-gray-400">QA Pass / HSE Incidents</div>
          <div className="mt-1 text-2xl font-extrabold text-emerald-400">98.4% / 0</div>
        </div>
      </div>

      {/* S-Curve Chart */}
      <div className="mt-8 rounded-xl border border-white/10 bg-[#0A0F1D] p-6">
        <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-gold-500">
          Cumulative S-Curve: Planned Value (PV) vs Earned Value (EV) vs Actual Cost (AC) in ₹ Cr
        </h2>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={SCURVE_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="quarter" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ backgroundColor: "#0A0F1D", borderColor: "#334155" }} />
              <Legend />
              <Line type="monotone" dataKey="PV" stroke="#94a3b8" strokeWidth={2} />
              <Line type="monotone" dataKey="EV" stroke="#C5A880" strokeWidth={3} />
              <Line type="monotone" dataKey="AC" stroke="#34d399" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Project Profitability Table */}
      <div className="mt-8 overflow-x-auto rounded-xl border border-white/10 bg-[#0A0F1D]">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-white/10 bg-[#111726] text-gray-400">
            <tr>
              <th className="p-4">Project</th>
              <th className="p-4">Budget (₹ Cr)</th>
              <th className="p-4">Spent (₹ Cr)</th>
              <th className="p-4">SPI</th>
              <th className="p-4">CPI</th>
              <th className="p-4">Tally ERP Sync</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {DEMO_PROJECTS.map((p) => (
              <tr key={p.id}>
                <td className="p-4 font-semibold text-white">{p.projectCode} — {p.name}</td>
                <td className="p-4">₹{p.budgetCr.toFixed(2)} Cr</td>
                <td className="p-4">₹{p.spentCr.toFixed(2)} Cr</td>
                <td className="p-4 text-gold-400">{p.spi}</td>
                <td className="p-4 text-emerald-400">{p.cpi}</td>
                <td className="p-4 text-emerald-400">Synced ✓</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
