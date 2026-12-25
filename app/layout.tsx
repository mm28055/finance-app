"use client";

import React, { useEffect, useState } from 'react';
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./fonts/inter.css";
import "./globals.css";
// Trigger Vercel Rebuild - Database Migration Update
import { Sidebar } from "@/components/Sidebar";
import { SectorChat } from "@/components/SectorChat";
import { NotesPanel } from "@/components/NotesPanel";
import { FilingsDrawer } from "@/components/FilingsDrawer";
import { ShiftsDrawer } from "@/components/ShiftsDrawer";
import { Toaster } from 'sonner';
import { Menu } from 'lucide-react';
import { VisitorCounter } from "@/components/VisitorCounter";

// The font's files sit in app/fonts, so building the site never needs Google (a failed fetch stopped
// the 25 Dec 2026 publish).
const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "300 600",
  variable: "--font-inter",
  adjustFontFallback: false,
  fallback: ["Inter More", "Inter Fallback"],
  declarations: [{
    prop: "unicode-range",
    value: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
  }],
});

import { Providers } from "@/components/Providers";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  // Computer: the notes in the sidebar can be hidden (its title stays); the choice is remembered on this device.
  const [isSidebarHidden, setIsSidebarHidden] = useState(false);
  useEffect(() => {
    try { setIsSidebarHidden(localStorage.getItem('sidebar-hidden') === '1'); } catch { }
  }, []);
  const setHidden = (hidden: boolean) => {
    setIsSidebarHidden(hidden);
    try { localStorage.setItem('sidebar-hidden', hidden ? '1' : '0'); } catch { }
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} ${inter.variable} ${isSidebarHidden ? 'sidebar-hidden' : ''} bg-[#FAFBFC] text-gray-800 min-h-screen antialiased`}>
        <Providers>
          {/* Mobile Header */}
          <div className="md:hidden fixed top-0 left-0 right-0 h-14 bg-white border-b border-gray-200 z-40 flex items-center px-4 justify-between">
            {/* The dashboard title sits here on a phone, beside the menu; it opens the dashboard fresh. */}
            <a href="/" className="text-lg font-semibold text-gray-800 tracking-tight">Manish Dashboard</a>
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Menu className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          <Sidebar
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
            isHidden={isSidebarHidden}
            onToggleHidden={() => { setHidden(!isSidebarHidden); setIsSidebarOpen(false); }}
          />
          {/* iPad only (globals.css): this brings the notes sidebar back */}
          <button
            onClick={() => { setHidden(false); setIsSidebarOpen(true); }}
            title="Show notes"
            className="tablet-menu-btn"
          >
            <Menu className="w-5 h-5" />
          </button>
          <SectorChat />
          <NotesPanel />
          <FilingsDrawer />
          <ShiftsDrawer />
          <div className="sidebar-shift pt-14 md:pt-0 md:pl-[260px] 2xl:pl-72 transition-all duration-300">
            {children}
          </div>
          <Toaster position="bottom-right" richColors />
          <VisitorCounter />
        </Providers>
      </body>
    </html>
  );
}
