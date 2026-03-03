/**
 * FEDERAL ASSOCIADOS — LUXURY NOIR CINEMATIC
 * Navbar: Sticky header with gold logo, transparent-to-dark scroll behavior,
 * elegant navigation links with Cinzel font.
 */

import { useState, useEffect } from "react";
import CadastroModal from "./CadastroModal";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cadastroOpen, setCadastroOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Benefícios", href: "#beneficios" },
    { label: "Como Funciona", href: "#como-funciona" },
    { label: "Planos", href: "#planos" },
    { label: "Depoimentos", href: "#depoimentos" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <>
    <CadastroModal isOpen={cadastroOpen} onClose={() => setCadastroOpen(false)} />
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled
          ? "oklch(0.085 0.005 60 / 0.97)"
          : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid oklch(1 0 0 / 6%)" : "none",
        boxShadow: scrolled ? "0 4px 30px oklch(0 0 0 / 0.5)" : "none",
      }}
    >
      <div className="container">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div
              className="w-9 h-9 flex items-center justify-center text-sm font-bold"
              style={{
                background: "linear-gradient(135deg, oklch(0.72 0.12 75), oklch(0.82 0.10 78))",
                color: "oklch(0.085 0.005 60)",
                fontFamily: "'Cinzel', serif",
                clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
              }}
            >
              FA
            </div>
            <div>
              <div
                style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  letterSpacing: "0.15em",
                  color: "oklch(0.94 0.015 75)",
                  lineHeight: 1.1,
                }}
              >
                FEDERAL
              </div>
              <div
                style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: "0.6rem",
                  letterSpacing: "0.3em",
                  color: "oklch(0.72 0.12 75)",
                  lineHeight: 1,
                }}
              >
                ASSOCIADOS
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: "0.65rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "oklch(0.70 0.010 75)",
                  transition: "color 0.3s ease",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.color = "oklch(0.82 0.10 78)";
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.color = "oklch(0.70 0.010 75)";
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <button
            onClick={() => setCadastroOpen(true)}
            className="hidden md:flex btn-gold items-center gap-2 px-5 py-2.5 rounded-sm"
            style={{ textDecoration: "none", border: "none", cursor: "pointer" }}
          >
            Ser Associado
          </button>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <span
              className="block w-6 h-px transition-all duration-300"
              style={{
                background: "oklch(0.72 0.12 75)",
                transform: menuOpen ? "rotate(45deg) translate(3px, 3px)" : "none",
              }}
            />
            <span
              className="block w-6 h-px transition-all duration-300"
              style={{
                background: "oklch(0.72 0.12 75)",
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              className="block w-6 h-px transition-all duration-300"
              style={{
                background: "oklch(0.72 0.12 75)",
                transform: menuOpen ? "rotate(-45deg) translate(3px, -3px)" : "none",
              }}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300"
        style={{
          maxHeight: menuOpen ? "400px" : "0",
          background: "oklch(0.085 0.005 60 / 0.98)",
          backdropFilter: "blur(12px)",
          borderTop: menuOpen ? "1px solid oklch(1 0 0 / 6%)" : "none",
        }}
      >
        <div className="container py-6 flex flex-col gap-5">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "0.75rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "oklch(0.70 0.010 75)",
                textDecoration: "none",
              }}
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => {
              setCadastroOpen(true);
              setMenuOpen(false);
            }}
            className="btn-gold flex items-center justify-center gap-2 px-5 py-3 rounded-sm mt-2"
            style={{ textDecoration: "none", border: "none", cursor: "pointer", width: "100%" }}
          >
            Ser Associado
          </button>
        </div>
      </div>
    </header>
    </>
  );
}
