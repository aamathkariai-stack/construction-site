export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <span className="text-xs font-bold uppercase tracking-widest text-gold-500">About Vivarta 3D Construct</span>
      <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
        Engineering, Architecture &amp; Digital Governance for Pune &amp; PCMC
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-gray-300">
        Vivarta 3D Construct unifies architectural design, turnkey civil construction, industrial engineering, and infrastructure execution inside a single transparent digital twin ecosystem. Every project is governed from BOQ estimation through BIM modeling, site execution, QA/QC, and client handover.
      </p>
      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
        {[
          { title: "Architecture & BIM Studio", desc: "Revit, IFC, and SketchUp design workflows integrated directly with real-time WebGL 3D client reviews." },
          { title: "Turnkey Execution", desc: "Residential townships, Grade-A commercial towers, Chakan MIDC industrial parks, and PCMC infrastructure." },
          { title: "Transparent Governance", desc: "Real-time Earned Value Management (SPI/CPI), RERA compliance, and isolated customer progress portals." },
        ].map((item) => (
          <div key={item.title} className="rounded-xl border border-white/10 bg-[#0A0F1D] p-5">
            <h2 className="text-base font-bold text-gold-400">{item.title}</h2>
            <p className="mt-2 text-xs leading-relaxed text-gray-400">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
