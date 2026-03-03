/**
 * FEDERAL ASSOCIADOS — LUXURY NOIR CINEMATIC
 * CTA Section: Full-width cinematic call-to-action with rain/bokeh background,
 * bold typography and dual CTAs.
 */

import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import CadastroModal from "./CadastroModal";

const CTA_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663396922720/jeWV3zsBxpe6BEK3Why9Ap/cta-bg-6gWAXamk6si82U8WMh7sKc.webp";

export default function CTASection() {
  const [cadastroOpen, setCadastroOpen] = useState(false);
  const ref = useScrollReveal(0.2);

  return (
    <>
    <CadastroModal isOpen={cadastroOpen} onClose={() => setCadastroOpen(false)} />
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${CTA_BG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.085 0.005 60 / 0.9) 0%, oklch(0.085 0.005 60 / 0.75) 100%)",
        }}
      />

      {/* Gold radial glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.72 0.12 75 / 0.06) 0%, transparent 65%)",
        }}
      />

      <div className="container relative z-10">
        <div ref={ref} className="reveal text-center max-w-3xl mx-auto">
          {/* Ornament */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-16" style={{ background: "linear-gradient(90deg, transparent, oklch(0.72 0.12 75 / 0.6))" }} />
            <div
              className="w-2 h-2 rotate-45"
              style={{ background: "oklch(0.72 0.12 75)" }}
            />
            <div className="h-px w-16" style={{ background: "linear-gradient(90deg, oklch(0.72 0.12 75 / 0.6), transparent)" }} />
          </div>

          <div className="section-label mb-5">Frete Grátis para Todo Brasil</div>

          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
              fontWeight: 300,
              color: "oklch(0.94 0.015 75)",
              lineHeight: 1.1,
              marginBottom: "1.5rem",
            }}
          >
            Faça seu Cadastro{" "}
            <span
              style={{
                fontStyle: "italic",
                fontWeight: 600,
                background:
                  "linear-gradient(135deg, oklch(0.65 0.10 72), oklch(0.82 0.10 78))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Agora
            </span>
          </h2>

          <p
            style={{
              fontFamily: "'Lato', sans-serif",
              fontSize: "1rem",
              fontWeight: 300,
              lineHeight: 1.8,
              color: "oklch(0.65 0.010 75)",
              marginBottom: "2.5rem",
            }}
          >
            Realizando seu cadastro durante o período promocional, o frete é{" "}
            <strong style={{ color: "oklch(0.82 0.10 78)", fontWeight: 700 }}>
              GRATUITO
            </strong>{" "}
            para receber seu chip Federal Associados. Haverá somente o custo da
            adesão do plano escolhido.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={() => setCadastroOpen(true)}
              className="btn-gold px-10 py-4 rounded-sm inline-flex items-center gap-2"
              style={{ textDecoration: "none", border: "none", cursor: "pointer" }}
            >
              Fazer meu Cadastro
            </button>
            <a
              href="#planos"
              className="btn-outline-gold px-10 py-4 rounded-sm inline-flex items-center gap-2"
              style={{ textDecoration: "none" }}
            >
              Ver Todos os Planos
            </a>
          </div>

          {/* Support note */}
          <div
            className="flex items-center justify-center gap-2 mt-10"
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "0.6rem",
              letterSpacing: "0.2em",
              color: "oklch(0.50 0.010 75)",
              textTransform: "uppercase",
            }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="oklch(0.72 0.12 75)" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            Suporte 24 horas — Sempre que você precisar
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
