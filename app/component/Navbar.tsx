"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-cream/90 backdrop-blur-sm border-b border-sand/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-sand flex items-center justify-center text-deep font-bold">M</div>
              <span className="font-semibold text-deep">ModaCasa</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm text-deep">
            <Link href="/products">Shop</Link>
            <Link href="#collections">Collections</Link>
            <Link href="#about">About</Link>
            <Link href="#contact">Contact</Link>
          </nav>

          <div className="flex items-center gap-3">
            <button className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-sand text-deep hover:bg-sand/40 transition">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h18M3 12h18M3 21h18" />
              </svg>
              Menu
            </button>

            <Link href="/cart" className="p-2 rounded-lg hover:bg-sand/20 transition">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 7M7 13l-2 7h14l-2-7M10 21a1 1 0 11-2 0 1 1 0 012 0zm8 0a1 1 0 11-2 0 1 1 0 012 0z"/>
              </svg>
            </Link>

            <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
              {open ? "✖" : "☰"}
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden pb-4">
            <nav className="flex flex-col gap-3 text-deep">
              <Link href="/products">Shop</Link>
              <Link href="#collections">Collections</Link>
              <Link href="#about">About</Link>
              <Link href="#contact">Contact</Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
