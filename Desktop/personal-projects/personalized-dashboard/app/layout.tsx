import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import "./globals.css";
import ScanlineOverlay from "@/components/ui/ScanlineOverlay";
import StatusBar from "@/components/ui/StatusBar";

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "dashboard",
  description: "personal command center",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geistMono.variable}>
      <body className="bg-forest text-sage font-mono antialiased">

        {/* ── ambient background layers ─────────────── */}

        {/* dot grid */}
        <div
          className="fixed inset-0 pointer-events-none"
          style={{
            zIndex: 0,
            backgroundImage:
              "radial-gradient(circle, rgba(74,222,128,0.15) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            opacity: 0.3,
          }}
        />

        {/* glow orb */}
        <div
          className="fixed pointer-events-none"
          style={{
            zIndex: 0,
            width: 350,
            height: 350,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(74,222,128,0.08) 0%, transparent 70%)",
            top: "25%",
            left: "45%",
            transform: "translate(-50%, -50%)",
            animation: "glow-drift 15s ease-in-out infinite",
          }}
        />

        {/* scan line */}
        <ScanlineOverlay />

        {/* ── content ───────────────────────────────── */}
        <div className="relative" style={{ zIndex: 10 }}>
          {children}
        </div>

        {/* ── status bar ────────────────────────────── */}
        <StatusBar />

      </body>
    </html>
  );
}
