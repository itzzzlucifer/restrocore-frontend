"use client";

import {
  BarChart,
  ChefHat,
  Home,
  Menu,
  Settings,
  ShoppingBag,
  Users,
  X,
  ChevronLeft, // New icon for collapse
  ChevronRight,
} from "lucide-react";
import Head from "next/head";
import Link from "next/link";
import React, { useState } from "react";

// This is the main layout for your software's dashboard section.
// It includes a responsive sidebar and a main content area.
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false); // Mobile sidebar state
  const [desktopSidebarExpanded, setDesktopSidebarExpanded] = useState(true); // New state for desktop sidebar
  const [reportsOpen, setReportsOpen] = useState(false); // Sub-links state

  // Reusable component for the sidebar's content
  const SidebarContent = ({ expanded }: { expanded: boolean }) => (
    <>
      <Head>
        <title>RestroCore</title>
      </Head>
      {/* Header - Only show full text when expanded */}
      <div className="text-2xl font-bold text-white mb-10 overflow-hidden">
        <Link href="/">
          <span className="text-cyan-400">
            {expanded ? "Restro" : "R"}
          </span>
          {expanded ? " Core" : ""}
        </Link>
      </div>
      <nav className="flex flex-col space-y-2 flex-grow">
        {/* Navigation Links */}
        {[
          { icon: Home, label: "Dashboard", href: "/dashboard" },
          { icon: ShoppingBag, label: "Orders", href: "/dashboard/orders" },
          { icon: ChefHat, label: "Inventory", href: "/dashboard/inventory" },
        ].map((item) => (
          <Link
            key={item.label}
            href={item.href}
            onClick={() => setSidebarOpen(false)}
            className="flex items-center p-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors whitespace-nowrap overflow-hidden"
          >
            <item.icon className="w-5 h-5 mr-3 flex-shrink-0" />
            <span className={!expanded ? "hidden" : "block"}>
              {item.label}
            </span>
          </Link>
        ))}

        {/* Reports with Sub-links */}
        <div className="flex flex-col">
          <button
            onClick={() => setReportsOpen(!reportsOpen)}
            className="flex items-center p-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors w-full text-left whitespace-nowrap overflow-hidden"
          >
            <BarChart className="w-5 h-5 mr-3 flex-shrink-0" />
            <span className={!expanded ? "hidden" : "block"}>Reports</span>
            {expanded && (
              <ChevronRight
                className={`w-4 h-4 ml-auto transition-transform ${
                  reportsOpen ? "rotate-90" : ""
                }`}
              />
            )}
          </button>
          {reportsOpen && expanded && (
            <div className="flex flex-col ml-8 mt-2 space-y-2">
              <Link
                href="/dashboard/reports/operational"
                onClick={() => setSidebarOpen(false)}
                className="flex items-center p-3 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
              >
                Operational
              </Link>
              <Link
                href="/dashboard/reports/financials"
                onClick={() => setSidebarOpen(false)}
                className="flex items-center p-3 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
              >
                Financials
              </Link>
            </div>
          )}
        </div>

        <Link
          href="/dashboard/staff"
          onClick={() => setSidebarOpen(false)}
          className="flex items-center p-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors whitespace-nowrap overflow-hidden"
        >
          <Users className="w-5 h-5 mr-3 flex-shrink-0" />
          <span className={!expanded ? "hidden" : "block"}>Staff</span>
        </Link>
      </nav>

      {/* Settings Link (bottom) */}
      <div className="mt-auto pt-4 border-t border-slate-800/50">
        <Link
          href="/dashboard/settings"
          onClick={() => setSidebarOpen(false)}
          className="flex items-center p-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors whitespace-nowrap overflow-hidden"
        >
          <Settings className="w-5 h-5 mr-3 flex-shrink-0" />
          <span className={!expanded ? "hidden" : "block"}>Settings</span>
        </Link>
      </div>
    </>
  );

  // New component for the desktop toggle button
  const ToggleButton = () => (
    <button
      onClick={() => setDesktopSidebarExpanded(!desktopSidebarExpanded)}
      className="absolute top-4 -right-3 p-1 rounded-full bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white transition-colors border border-slate-700 shadow-lg"
      aria-label={desktopSidebarExpanded ? "Collapse Sidebar" : "Expand Sidebar"}
    >
      {desktopSidebarExpanded ? (
        <ChevronLeft className="w-4 h-4" />
      ) : (
        <ChevronRight className="w-4 h-4" />
      )}
    </button>
  );

  return (
    <>
      <div className="flex min-h-screen bg-slate-900 text-white">
        {/* Mobile Sidebar (off-canvas) */}
        <div
          className={`fixed inset-0 bg-slate-950 z-50 p-6 flex flex-col md:hidden transition-transform duration-300 ease-in-out ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <button
            onClick={() => setSidebarOpen(false)}
            className="self-end mb-4 text-slate-400 hover:text-white"
          >
            <X className="w-6 h-6" />
          </button>
          <SidebarContent expanded={true} /> {/* Mobile always expanded */}
        </div>

        {/* Desktop Sidebar */}
        <aside
          // Use conditional width for the desktop sidebar
          className={`relative flex-shrink-0 bg-slate-950 p-6 hidden md:flex flex-col transition-all duration-300 ease-in-out ${
            desktopSidebarExpanded ? "w-64" : "w-20" // 64 for expanded, 20 for collapsed
          }`}
        >
          <SidebarContent expanded={desktopSidebarExpanded} />
          <ToggleButton />
        </aside>

        {/* Main Content Area */}
        <main
          className={`flex-1 flex flex-col bg-slate-900 transition-all duration-300 ease-in-out`}
        >
          {/* Header for Mobile with Hamburger Menu */}
          <header className="md:hidden flex items-center justify-between p-4 border-b border-slate-800 sticky top-0 bg-slate-900/80 backdrop-blur-sm z-40">
            <div className="text-xl font-bold text-white">
              <Link href="/">
                <span className="text-cyan-400">Restro</span> Core
              </Link>
            </div>
            <button
              onClick={() => setSidebarOpen(true)}
              className="text-slate-200 hover:text-white"
            >
              <Menu className="w-6 h-6" />
            </button>
          </header>

          <div className="flex-1 p-6 md:p-10 overflow-y-auto">{children}</div>
        </main>
      </div>
    </>
  );
}