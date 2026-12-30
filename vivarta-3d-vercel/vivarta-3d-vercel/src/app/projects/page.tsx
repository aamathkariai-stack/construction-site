"use client";

import { useState } from "react";
import Link from "next/link";
import { DEMO_PROJECTS } from "@/lib/db";

const CATEGORIES = ["All", "Commercial", "Residential", "Industrial", "Infrastructure"];

export default function ProjectsPage() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? DEMO_PROJECTS : DEMO_PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-gold-500">CMS-Synced Portfolio</span>
          <h1 className="mt-1 text-3xl font-extrabold text-white">Pune &amp; PCMC Projects</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                filter === c ? "bg-gold-500 text-[#0A0F1D]" : "border border-white/10 bg-[#0A0F1D] text-gray-300"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {filtered.map((p) => (
          <Link
            key={p.id}
            href={`/projects/${p.id}`}
            className="rounded-xl border border-white/10 bg-[#0A0F1D] p-6 transition hover:border-gold-500/50"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-gold-500">{p.projectCode}</span>
              <span className="rounded bg-white/5 px-2.5 py-0.5 text-[11px] text-gray-300">{p.category}</span>
            </div>
            <h2 className="mt-3 text-xl font-bold text-white">{p.name}</h2>
            <p className="mt-1 text-xs text-gray-400">{p.location} • RERA: {p.reraId}</p>
            <p className="mt-3 text-xs leading-relaxed text-gray-300">{p.description}</p>
            <div className="mt-5">
              <div className="flex justify-between text-xs">
                <span className="text-gray-400">{p.status}</span>
                <span className="font-bold text-gold-400">{p.progressPercent}% Complete</span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full bg-gold-500" style={{ width: `${p.progressPercent}%` }} />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
