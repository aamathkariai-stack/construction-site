import Link from "next/link";

const SERVICES = [
  { name: "Architecture & Building Design", scope: "Master planning, conceptual 3D massing, BIM modeling, municipal sanction drawings." },
  { name: "Residential Construction", scope: "High-rise townships, luxury villas, Mivan formwork RCC, and turnkey residential delivery." },
  { name: "Commercial Construction", scope: "IT parks, Grade-A office towers, post-tensioned slabs, and unitized glass facades." },
  { name: "Industrial & Logistics", scope: "Pre-engineered buildings (PEB), FM2 flooring, crane girders, and solar roofing in Chakan/Talegaon." },
  { name: "Interior Design", scope: "Corporate atriums, luxury residences, MEP fitouts, and 3D material visualization." },
  { name: "Infrastructure & Consultancy", scope: "Elevated viaducts, roads, project management consultancy (PMC), and quantity surveying." },
];

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <span className="text-xs font-bold uppercase tracking-widest text-gold-500">Capabilities</span>
      <h1 className="mt-2 text-3xl font-extrabold text-white">End-to-End Construction &amp; Design Services</h1>
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s) => (
          <div key={s.name} className="rounded-xl border border-white/10 bg-[#0A0F1D] p-6">
            <h2 className="text-base font-bold text-white">{s.name}</h2>
            <p className="mt-2 text-xs leading-relaxed text-gray-400">{s.scope}</p>
            <Link href="/crm" className="mt-4 inline-block text-xs font-semibold text-gold-500 hover:underline">
              Request BOQ Estimate →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
