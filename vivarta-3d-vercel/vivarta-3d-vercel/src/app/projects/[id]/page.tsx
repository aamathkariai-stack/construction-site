"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { DEMO_PROJECTS } from "@/lib/db";
import { CheckCircle2, Clock, Circle } from "lucide-react";

const ThreeDViewer = dynamic(() => import("@/components/3d/ThreeDViewer"), { ssr: false });

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const project = DEMO_PROJECTS.find((p) => p.id === params.id) ?? DEMO_PROJECTS[0];
  const [form, setForm] = useState({ name: "", phone: "", email: "", company: "", enquiryType: "Site Visit", message: "" });
  const [submitted, setSubmitted] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, projectId: project.id }),
    });
    const data = await res.json();
    if (res.ok) {
      setSubmitted(`Enquiry logged (${data.referenceId}). Our Pune commercial team will contact you shortly.`);
      setForm({ name: "", phone: "", email: "", company: "", enquiryType: "Site Visit", message: "" });
    } else {
      setSubmitted(data.error || "Please check your details.");
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-gold-500">
            {project.projectCode} • {project.category} • {project.location}
          </span>
          <h1 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">{project.name}</h1>
        </div>
        <span className="rounded-md border border-gold-500/40 bg-gold-500/10 px-3 py-1.5 text-xs font-bold text-gold-400">
          {project.status} ({project.progressPercent}% Complete)
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <ThreeDViewer projectName={project.name} />
        </div>

        <div className="space-y-6 lg:col-span-4">
          <div className="rounded-xl border border-white/10 bg-[#0A0F1D] p-5">
            <h2 className="text-sm font-bold uppercase tracking-wider text-gold-500">Specifications</h2>
            <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded bg-white/5 p-3">
                <span className="block text-[10px] text-gray-400">Built-up Area</span>
                <span className="font-bold text-white">{project.specs.area}</span>
              </div>
              <div className="rounded bg-white/5 p-3">
                <span className="block text-[10px] text-gray-400">Elevation</span>
                <span className="font-bold text-white">{project.specs.floors}</span>
              </div>
              <div className="rounded bg-white/5 p-3">
                <span className="block text-[10px] text-gray-400">Structure</span>
                <span className="font-bold text-white">{project.specs.structure}</span>
              </div>
              <div className="rounded bg-white/5 p-3">
                <span className="block text-[10px] text-gray-400">Target Completion</span>
                <span className="font-bold text-white">{project.specs.completion}</span>
              </div>
            </div>

            <h3 className="mt-5 text-sm font-bold text-white">Construction Milestones</h3>
            <ul className="mt-3 space-y-2.5 text-xs">
              {project.milestones.map((m) => (
                <li key={m.title} className="flex items-start gap-2.5">
                  {m.status === "COMPLETED" && <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />}
                  {m.status === "IN_PROGRESS" && <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />}
                  {m.status === "UPCOMING" && <Circle className="mt-0.5 h-4 w-4 shrink-0 text-gray-500" />}
                  <div>
                    <div className="font-medium text-white">{m.title}</div>
                    <div className="text-[11px] text-gray-400">{m.date} • {m.status.replace("_", " ")}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#0A0F1D] p-5">
            <h2 className="text-sm font-bold uppercase tracking-wider text-gold-500">Enquire / Book 3D Site Visit</h2>
            <form onSubmit={handleSubmit} className="mt-3 space-y-3 text-xs">
              <input
                required
                placeholder="Full Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded border border-white/15 bg-[#111726] px-3 py-2 text-white outline-none focus:border-gold-500"
              />
              <input
                required
                placeholder="Phone (+91 98XXXXXXXX)"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full rounded border border-white/15 bg-[#111726] px-3 py-2 text-white outline-none focus:border-gold-500"
              />
              <input
                required
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded border border-white/15 bg-[#111726] px-3 py-2 text-white outline-none focus:border-gold-500"
              />
              <textarea
                rows={2}
                placeholder="Project requirement or site visit preference"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full rounded border border-white/15 bg-[#111726] px-3 py-2 text-white outline-none focus:border-gold-500"
              />
              <button
                type="submit"
                className="w-full rounded-md bg-gold-500 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0A0F1D] hover:bg-gold-400"
              >
                Submit Enquiry
              </button>
              {submitted && <p className="rounded bg-emerald-500/10 p-2 text-[11px] text-emerald-300">{submitted}</p>}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
