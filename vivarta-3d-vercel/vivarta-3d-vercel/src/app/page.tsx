import Link from "next/link";
import dynamic from "next/dynamic";
import { SHOWCASE_CARDS } from "@/lib/db";
import { ArrowRight, Play, ShieldCheck, Layers, Cpu } from "lucide-react";

const ThreeDViewer = dynamic(() => import("@/components/3d/ThreeDViewer"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[480px] items-center justify-center rounded-xl border border-white/10 bg-[#0A0F1D] text-xs text-gold-500">
      Initializing WebGL 2.0 3D Digital Twin...
    </div>
  ),
});

export default function HomePage() {
  return (
    <div className="bg-[#070B14]">
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-gold-400">
              Pune &amp; PCMC • Connected BIM + ERP Digital Ecosystem
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              The Digital Twin of Construction &amp; Architecture
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-gray-400 sm:text-base">
              Explore hyper-realistic 3D architectural models, live project schedules, and integrated commercial workflows built for residential, commercial, industrial, and infrastructure developments.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/projects/vvt-2026-089"
              className="inline-flex items-center gap-2 rounded-lg bg-gold-500 px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#0A0F1D] transition hover:bg-gold-400"
            >
              <Play className="h-4 w-4" /> Launch 3D Walkthrough
            </Link>
            <Link
              href="/crm"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:border-gold-500/50"
            >
              Request BOQ Quote <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Interactive 3D Hero Canvas */}
        <ThreeDViewer projectName="Wakad Flagship Commercial Twin Towers" />

        {/* Verified / Demo KPI Strip */}
        <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl border border-white/10 bg-[#0A0F1D] p-5 sm:grid-cols-4">
          <div>
            <div className="text-2xl font-extrabold text-gold-500">24+</div>
            <div className="text-xs text-gray-400">Active Sites (Demo Data)</div>
          </div>
          <div>
            <div className="text-2xl font-extrabold text-white">12.8M</div>
            <div className="text-xs text-gray-400">Sq.Ft Engineered (Demo)</div>
          </div>
          <div>
            <div className="text-2xl font-extrabold text-white">350+</div>
            <div className="text-xs text-gray-400">BIM &amp; CAD Models</div>
          </div>
          <div>
            <div className="text-2xl font-extrabold text-emerald-400">Pune / PCMC</div>
            <div className="text-xs text-gray-400">Primary Operating Region</div>
          </div>
        </div>
      </section>

      {/* 9-Card 3D Architectural & Construction Showcase Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              9-Point 3D Construction &amp; Architectural Showcase
            </h2>
            <p className="mt-1 text-sm text-gray-400">
              Commercial towers, townships, heavy equipment, structural BIM, interiors, infrastructure, industrial parks, turnkey villas, and foundation engineering.
            </p>
          </div>
          <Link href="/projects" className="text-xs font-semibold uppercase tracking-wider text-gold-500 hover:underline">
            View All Projects →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SHOWCASE_CARDS.map((card) => (
            <Link
              key={card.id}
              href={`/projects/${card.projectId}`}
              className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#0A0F1D] p-5 transition hover:border-gold-500/50 hover:bg-[#111726]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-gold-500">{card.id}</span>
                  <span className="rounded border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-gray-300">
                    {card.tag}
                  </span>
                </div>
                <div className="my-4 flex h-32 items-center justify-center rounded-lg border border-white/5 bg-gradient-to-br from-[#131C31] via-[#0E1525] to-[#1D283A] p-4 text-center">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-gold-400">
                      {card.category}
                    </div>
                    <div className="mt-1 text-base font-bold text-white group-hover:text-gold-400">
                      {card.title}
                    </div>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-gray-400">{card.summary}</p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs font-semibold text-gold-500">
                <span>Inspect 3D Model &amp; Specs</span>
                <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Connected Ecosystem Capabilities */}
      <section className="border-t border-white/10 bg-[#0A0F1D] py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-[#111726] p-6">
            <Layers className="h-6 w-6 text-gold-500" />
            <h3 className="mt-4 text-base font-bold text-white">Automated Project CMS</h3>
            <p className="mt-2 text-xs leading-relaxed text-gray-400">
              Upload Revit, IFC, or GLB files once. After management sign-off, public project pages and customer portals synchronize automatically.
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#111726] p-6">
            <Cpu className="h-6 w-6 text-gold-500" />
            <h3 className="mt-4 text-base font-bold text-white">CRM, BOQ &amp; Operational ERP</h3>
            <p className="mt-2 text-xs leading-relaxed text-gray-400">
              Manage Pune/PCMC leads, decimal-precision BOQ quotations with 18% GST, procurement POs, warehouse stock, and project S-Curves.
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#111726] p-6">
            <ShieldCheck className="h-6 w-6 text-gold-500" />
            <h3 className="mt-4 text-base font-bold text-white">Role-Based Customer Portal</h3>
            <p className="mt-2 text-xs leading-relaxed text-gray-400">
              Isolated client dashboards displaying approved progress, WBS Gantt schedules, payment milestones, and service request tickets.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
