"use client";

import { useState } from "react";

interface BoqRow {
  code: string;
  scope: string;
  unit: string;
  qty: number;
  rate: number;
  markup: number;
}

const INITIAL_BOQ: BoqRow[] = [
  { code: "1.01", scope: "Deep Excavation & Soil Piling (Hard Rock)", unit: "cum", qty: 42500, rate: 1150, markup: 12 },
  { code: "1.02", scope: "RCC Substructure (M40 Grade, FE550 Rebar)", unit: "cum", qty: 18200, rate: 8400, markup: 12.5 },
  { code: "1.03", scope: "Superstructure Core & Post-Tensioned Slabs", unit: "cum", qty: 22400, rate: 8800, markup: 12.5 },
  { code: "2.01", scope: "Unitized Exterior Facade Glazing (Low-E)", unit: "sqm", qty: 14800, rate: 12200, markup: 14 },
  { code: "3.01", scope: "HVAC, MEP, Firefighting & Substation", unit: "lot", qty: 1, rate: 145000000, markup: 10 },
];

export default function CrmBoqPage() {
  const [rows, setRows] = useState<BoqRow[]>(INITIAL_BOQ);
  const [approved, setApproved] = useState(false);

  const subtotal = rows.reduce((sum, r) => sum + r.qty * r.rate * (1 + r.markup / 100), 0);
  const overheads = subtotal * 0.065;
  const gst = (subtotal + overheads) * 0.18;
  const grandTotal = subtotal + overheads + gst;

  const formatINR = (val: number) =>
    "₹" + Math.round(val).toLocaleString("en-IN");

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-gold-500">Phase 3 • CRM &amp; Commercial Suite</span>
          <h1 className="mt-1 text-3xl font-extrabold text-white">Estimation, BOQ &amp; Quotation Engine</h1>
        </div>
        <button
          onClick={() => setApproved(!approved)}
          className={`rounded-lg px-4 py-2.5 text-xs font-bold uppercase tracking-wider ${
            approved ? "bg-emerald-500 text-[#0A0F1D]" : "bg-gold-500 text-[#0A0F1D]"
          }`}
        >
          {approved ? "Director Approved & Signed ✓" : "Approve & Sign Quotation"}
        </button>
      </div>

      <div className="mt-8 overflow-x-auto rounded-xl border border-white/10 bg-[#0A0F1D]">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-white/10 bg-[#111726] text-gray-400">
            <tr>
              <th className="p-3">Code</th>
              <th className="p-3">Work Scope</th>
              <th className="p-3">Unit</th>
              <th className="p-3">Qty</th>
              <th className="p-3">Rate (₹)</th>
              <th className="p-3">Markup %</th>
              <th className="p-3 text-right">Gross Total (₹)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {rows.map((row, idx) => {
              const gross = row.qty * row.rate * (1 + row.markup / 100);
              return (
                <tr key={row.code}>
                  <td className="p-3 font-mono text-gold-400">{row.code}</td>
                  <td className="p-3 font-medium text-white">{row.scope}</td>
                  <td className="p-3 text-gray-400">{row.unit}</td>
                  <td className="p-3">
                    <input
                      type="number"
                      value={row.qty}
                      onChange={(e) => {
                        const copy = [...rows];
                        copy[idx].qty = Number(e.target.value) || 0;
                        setRows(copy);
                      }}
                      className="w-24 rounded border border-white/15 bg-[#111726] px-2 py-1 text-white"
                    />
                  </td>
                  <td className="p-3">{row.rate.toLocaleString("en-IN")}</td>
                  <td className="p-3">{row.markup}%</td>
                  <td className="p-3 text-right font-semibold text-white">{formatINR(gross)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-white/10 bg-[#111726] p-5 sm:grid-cols-4">
        <div>
          <span className="text-[11px] text-gray-400">BOQ Subtotal</span>
          <div className="text-lg font-bold text-white">{formatINR(subtotal)}</div>
        </div>
        <div>
          <span className="text-[11px] text-gray-400">Overheads (6.5%)</span>
          <div className="text-lg font-bold text-white">{formatINR(overheads)}</div>
        </div>
        <div>
          <span className="text-[11px] text-gray-400">GST (18%)</span>
          <div className="text-lg font-bold text-white">{formatINR(gst)}</div>
        </div>
        <div>
          <span className="text-[11px] text-gold-400">Grand Total (INR)</span>
          <div className="text-xl font-extrabold text-gold-500">{formatINR(grandTotal)}</div>
        </div>
      </div>
    </div>
  );
}
