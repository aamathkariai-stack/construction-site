"use client";

import { useState } from "react";
import Link from "next/link";

const WBS_ITEMS = [
  { code: "WBS 1.0", name: "Substructure & Piling", pct: 100, start: 0, width: 22, status: "Completed" },
  { code: "WBS 2.0", name: "Podium RCC & Amenities", pct: 100, start: 18, width: 24, status: "Completed" },
  { code: "WBS 3.0", name: "Tower A Structural Core (L01-L24)", pct: 78, start: 35, width: 42, status: "In Progress" },
  { code: "WBS 4.0", name: "Facade Glazing & External Cladding", pct: 15, start: 62, width: 26, status: "Active" },
  { code: "WBS 5.0", name: "MEP & Building Services", pct: 32, start: 54, width: 34, status: "Active" },
];

export default function ClientPortalPage() {
  const [ticketTitle, setTicketTitle] = useState("");
  const [tickets, setTickets] = useState([
    { id: "SR-1082", title: "Site Visit Request for Atrium Finishing", status: "SCHEDULED" },
    { id: "SR-1064", title: "Material Specification Clarification (Facade Glass)", status: "RESOLVED" },
  ]);

  const addTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketTitle.trim()) return;
    setTickets([{ id: `SR-${Math.floor(1100 + Math.random() * 800)}`, title: ticketTitle, status: "OPEN" }, ...tickets]);
    setTicketTitle("");
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-gold-500">Customer Portal • Isolated Client View</span>
          <h1 className="mt-1 text-2xl font-extrabold text-white">Vivarta Tech Park &amp; Towers (Wakad, PCMC)</h1>
          <p className="text-xs text-gray-400">Client: Amit Desai (Dynasty Tech) • RERA: P5210002489 • SPI: 0.97 (On Track)</p>
        </div>
        <Link href="/projects/vvt-2026-089" className="rounded-lg bg-gold-500 px-4 py-2 text-xs font-bold text-[#0A0F1D]">
          Open 3D Digital Twin
        </Link>
      </div>

      {/* WBS Gantt Schedule */}
      <div className="mt-8 rounded-xl border border-white/10 bg-[#0A0F1D] p-6">
        <h2 className="text-sm font-bold uppercase tracking-wider text-gold-500">WBS &amp; Interactive Schedule (Gantt)</h2>
        <div className="mt-5 space-y-4">
          {WBS_ITEMS.map((item) => (
            <div key={item.code} className="grid grid-cols-1 items-center gap-3 md:grid-cols-12">
              <div className="md:col-span-4">
                <div className="text-xs font-semibold text-white">{item.code} | {item.name}</div>
                <div className="text-[11px] text-gray-400">{item.pct}% Complete • {item.status}</div>
              </div>
              <div className="relative h-6 rounded bg-white/5 md:col-span-8">
                <div
                  className={`absolute top-1 h-4 rounded ${item.pct === 100 ? "bg-emerald-500" : "bg-gold-500"}`}
                  style={{ left: `${item.start}%`, width: `${item.width}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Financial Ledger */}
        <div className="rounded-xl border border-white/10 bg-[#0A0F1D] p-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-gold-500">Billing &amp; Milestone Ledger</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
            <div className="rounded bg-white/5 p-3">
              <span className="text-gray-400">Contract Value</span>
              <div className="text-base font-bold text-white">₹42.85 Cr</div>
            </div>
            <div className="rounded bg-white/5 p-3">
              <span className="text-gray-400">Paid to Date</span>
              <div className="text-base font-bold text-emerald-400">₹26.10 Cr</div>
            </div>
          </div>
          <div className="mt-4 rounded border border-gold-500/30 bg-gold-500/10 p-3 text-xs">
            <div className="font-bold text-gold-400">INV-2026-142 • Milestone 14: L18 Slab Cast</div>
            <div className="mt-1 text-gray-300">Amount Due: ₹2.40 Cr • Due Date: 10 Jan 2027</div>
          </div>
        </div>

        {/* Service Requests */}
        <div className="rounded-xl border border-white/10 bg-[#0A0F1D] p-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-gold-500">Service Requests</h2>
          <form onSubmit={addTicket} className="mt-3 flex gap-2">
            <input
              value={ticketTitle}
              onChange={(e) => setTicketTitle(e.target.value)}
              placeholder="Raise new site visit or engineering query..."
              className="flex-1 rounded border border-white/15 bg-[#111726] px-3 py-2 text-xs text-white"
            />
            <button type="submit" className="rounded bg-gold-500 px-3 py-2 text-xs font-bold text-[#0A0F1D]">
              Submit
            </button>
          </form>
          <ul className="mt-4 space-y-2 text-xs">
            {tickets.map((t) => (
              <li key={t.id} className="flex items-center justify-between rounded bg-white/5 px-3 py-2">
                <span className="text-white"><strong className="text-gold-400">{t.id}</strong> — {t.title}</span>
                <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] text-gray-300">{t.status}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
