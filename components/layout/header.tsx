"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Logo } from "@/components/brand/logo"

const navLinks = [
  { href: "/", label: "Início" },
  { href: "/sobre-nos", label: "Sobre Nós" },
  { href: "/contacto", label: "Contacto" },
]

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full bg-[#1C1917]/95 backdrop-blur-md border-b border-[#F59E0B]/15">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center group shrink-0">
            <Logo className="h-10 w-auto hidden sm:block group-hover:opacity-90 transition-opacity" />
            <Logo variant="compact" className="h-9 w-9 sm:hidden group-hover:opacity-90 transition-opacity" />
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#94A3B8] hover:text-[#F59E0B] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2 rounded-full bg-[#292524] px-3 py-1.5 border border-[#44403C]">
              <span className="text-xs font-bold text-[#EF4444]">18+</span>
              <span className="text-xs text-[#94A3B8]">Jogo Responsável</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden flex items-center justify-center rounded-lg p-2 text-[#F8FAFC] hover:bg-[#292524] transition-colors"
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden border-t border-[#44403C] py-4">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-lg px-4 py-3 text-sm font-medium text-[#94A3B8] hover:bg-[#292524] hover:text-[#F59E0B] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="mt-4 px-4">
              <div className="flex items-center gap-2 rounded-full bg-[#292524] px-3 py-2 border border-[#44403C] w-fit">
                <span className="text-xs font-bold text-[#EF4444]">18+</span>
                <span className="text-xs text-[#94A3B8]">Jogo Responsável</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
