"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";

export default function SideBarMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="relative">
      <button
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        onClick={() => setOpen((s) => !s)}
        className="p-2 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-400 mr-2"
      >
        <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />

          {/* Sidebar */}
          <aside className="relative z-10 w-64 max-w-full h-full bg-white shadow-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">C</span>
                <h3 className="text-lg font-semibold">CAVEM</h3>
              </div>
              <button aria-label="Close menu" onClick={() => setOpen(false)} className="p-1 rounded hover:bg-gray-100">
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <nav>
              <ul className="flex flex-col">
                <li>
                  <Link href="/" className="block px-3 py-2 rounded hover:bg-gray-100" onClick={() => setOpen(false)}>
                    Inicio
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="block px-3 py-2 rounded hover:bg-gray-100" onClick={() => setOpen(false)}>
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/settings" className="block px-3 py-2 rounded hover:bg-gray-100" onClick={() => setOpen(false)}>
                    Settings
                  </Link>
                </li>
              </ul>
            </nav>

            <div className="mt-auto text-sm text-gray-500 pt-6 border-t">
              © {new Date().getFullYear()} CAVEM
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
