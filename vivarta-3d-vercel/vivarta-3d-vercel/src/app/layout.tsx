import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

export const metadata: Metadata = {
  title: "Vivarta 3D Construct | 3D Architecture, Construction & Digital Twin Platform",
  description:
    "Premium 3D Construction, Architecture, BIM Digital Twin, CRM & Enterprise ERP Ecosystem for Pune & PCMC, India.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-[#070B14] text-[#F5F3EF] antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
