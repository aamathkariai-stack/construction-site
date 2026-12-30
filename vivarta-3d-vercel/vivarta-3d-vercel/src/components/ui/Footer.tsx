import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0A0F1D] text-gray-400">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-12 md:grid-cols-4">
        <div>
          <h3 className="text-sm font-bold tracking-wider text-white">VIVARTA 3D CONSTRUCT</h3>
          <p className="mt-3 text-xs leading-relaxed">
            Integrated 3D Architecture, Turnkey Construction, BIM Digital Twin, CRM &amp; Enterprise ERP Platform for Pune &amp; PCMC, Maharashtra, India.
          </p>
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-gold-500">Commercial Platform</h4>
          <ul className="mt-3 space-y-2 text-xs">
            <li><Link href="/about" className="hover:text-white">About Studio</Link></li>
            <li><Link href="/services" className="hover:text-white">Turnkey Services</Link></li>
            <li><Link href="/projects" className="hover:text-white">Project Portfolio</Link></li>
            <li><Link href="/projects/vvt-2026-089" className="hover:text-white">Interactive 3D Studio</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-gold-500">Enterprise Ecosystem</h4>
          <ul className="mt-3 space-y-2 text-xs">
            <li><Link href="/cms" className="hover:text-white">Central Project CMS</Link></li>
            <li><Link href="/crm" className="hover:text-white">CRM &amp; BOQ Estimation</Link></li>
            <li><Link href="/client-portal" className="hover:text-white">Customer Portal &amp; Gantt</Link></li>
            <li><Link href="/erp" className="hover:text-white">Operational ERP Suite</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-gold-500">Pune / PCMC Office</h4>
          <p className="mt-3 text-xs leading-relaxed">
            Wakad Business Corridor, Pimpri-Chinchwad (PCMC), Pune 411057, Maharashtra, India
          </p>
          <p className="mt-2 text-[11px] text-gray-500">
            ISO 9001:2015 • MahaRERA Compliant • Demo Dataset Active
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-[11px] text-gray-500">
        © 2026 Vivarta 3D Construct. All rights reserved.
      </div>
    </footer>
  );
}
