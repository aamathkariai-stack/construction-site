"use client";

import { useState } from "react";
import { DEMO_PROJECTS } from "@/lib/db";

export default function CmsPage() {
  const [statuses, setStatuses] = useState<Record<string, string>>({
    "vvt-2026-089": "APPROVED_PUBLISHED",
    "vvt-2026-074": "APPROVED_PUBLISHED",
    "vvt-2026-092": "UNDER_REVIEW",
    "vvt-2026-104": "DRAFT",
  });

  const advanceStatus = (id: string) => {
    const order = ["DRAFT", "UNDER_REVIEW", "APPROVED_PUBLISHED"];
    const next = order[(order.indexOf(statuses[id]) + 1) % order.length];
    setStatuses({ ...statuses, [id]: next });
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <span className="text-xs font-bold uppercase tracking-widest text-gold-500">Central Project CMS &amp; BIM Pipeline</span>
      <h1 className="mt-1 text-3xl font-extrabold text-white">Project Publishing &amp; Asset Governance</h1>
      <p className="mt-2 text-xs text-gray-400">
        Workflow: Project Entry → CAD/BIM Upload (.rvt / .ifc / .glb) → Draco Optimization → Management Approval → Public Website Sync.
      </p>

      <div className="mt-8 overflow-x-auto rounded-xl border border-white/10 bg-[#0A0F1D]">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-white/10 bg-[#111726] text-gray-400">
            <tr>
              <th className="p-4">Code</th>
              <th className="p-4">Project Name</th>
              <th className="p-4">Location</th>
              <th className="p-4">3D / BIM Asset</th>
              <th className="p-4">Publication State</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {DEMO_PROJECTS.map((p) => (
              <tr key={p.id} className="hover:bg-white/[0.02]">
                <td className="p-4 font-mono text-gold-400">{p.projectCode}</td>
                <td className="p-4 font-semibold text-white">{p.name}</td>
                <td className="p-4 text-gray-300">{p.location}</td>
                <td className="p-4 text-emerald-400">Draco GLB Ready (24.2 MB)</td>
                <td className="p-4">
                  <span className="rounded border border-gold-500/30 bg-gold-500/10 px-2.5 py-1 text-[11px] font-semibold text-gold-400">
                    {statuses[p.id]}
                  </span>
                </td>
                <td className="p-4">
                  <button
                    onClick={() => advanceStatus(p.id)}
                    className="rounded bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-gold-500 hover:text-[#0A0F1D]"
                  >
                    Advance Stage
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
