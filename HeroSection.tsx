/**
 * FEDERAL ASSOCIADOS — LUXURY NOIR CINEMATIC
 * Hero Section: Full-viewport cinematic hero with premium photography,
 * dramatic text reveal, and gold CTA buttons.
 * 
 * Layout Strategy:
 * - Image positioned in upper 60% of viewport
 * - Text positioned below image without overlap
 * - Fully responsive with media queries
 * - No overflow cutting or height constraints
 */

import { useEffect, useState } from "react";
import CadastroModal from "./CadastroModal";

const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663396922720/jeWV3zsBxpe6BEK3Why9Ap/hero-eagle-top-talons-9bMUhuRCyUdZSNmdJ8mUMm.webp";

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false);
  const [cadastroOpen, setCadastroOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <CadastroModal isOpen={cadastroOpen} onClose={() => setCadastroOpen(false)} />
      <section
        className="relative w-full bg-cover bg-center"
        style={{
          background: "oklch(0.085 0.005 60)",
          minHeight: "auto",
          paddingTop: "60px",
          paddingBottom: "40px",
        }}
      >
        {/* Background Image - Top Section */}
        <div
          className="w-full transition-opacity duration-1000"
          style={{
            backgroundImage: `url(${HERO_BG})`,
            backgroundSize: "contain",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center center",
            backgroundAttachment: "scroll",
            opacity: loaded ? 1 : 0,
            minHeight: "clamp(300px, 50vh, 600px)",
            marginBottom: "20px",
          }}
        />

        {/* Gradient Overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(105deg, oklch(0.085 0.005 60 / 0.85) 0%, oklch(0.085 0.005 60 / 0.6) 40%, oklch(0.085 0.005 60 / 0.3) 100%)",
            zIndex: 1,
          }}
        />

        {/* Content Section - Below Image */}
        <div className="container relative z-10 w-full px-4 mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            {/* Label */}
            <div
              className="flex items-center justify-center gap-3 mb-6 sm:mb-8"
              style={{
                opacity: loaded ? 1 : 0,
                transform: loaded ? "translateY(0)" : "translateY(20px)",
                transition: "opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s",
              }}
            >
              <div
                className="h-px w-6 sm:w-8"
                style={{
                  background:
                    "linear-gradient(90deg, oklch(0.72 0.12 75), transparent)",
                }}
              />
              <span
                className="section-label"
                style={{
                  fontFamily: "'Paytone One', sans-serif",
                  fontSize: "clamp(0.75rem, 1.5vw, 0.95rem)",
                  letterSpacing: "0.1em",
                  color: "oklch(0.72 0.12 75)",
                  textTransform: "uppercase",
                }}
              >
                Exclusivo para Associados
              </span>
            </div>

            {/* Main Title */}
            <h1
              style={{
                fontFamily: "'Paytone One', sans-serif",
                fontSize: "clamp(2rem, 8vw, 5rem)",
                fontWeight: 400,
                lineHeight: 1.1,
                color: "oklch(1 0 0)",
                marginBottom: "0.5rem",
                opacity: loaded ? 1 : 0,
                transform: loaded ? "translateY(0)" : "translateY(30px)",
                transition: "opacity 0.9s ease 0.4s, transform 0.9s ease 0.4s",
                wordBreak: "break-word",
              }}
            >
              Como Economizar
              <br />
              <span
                style={{
                  fontStyle: "normal",
                  fontWeight: 400,
                  color: "oklch(0.85 0.15 72)",
                  display: "block",
                }}
              >
                e Ter Internet
              </span>
              <br />
              Ilimitada!
            </h1>

            {/* Subtitle */}
            <p
              style={{
                fontFamily: "'Paytone One', sans-serif",
                fontSize: "clamp(0.95rem, 2.5vw, 1.25rem)",
                fontWeight: 400,
                lineHeight: 1.6,
                color: "oklch(0.92 0.015 75)",
                maxWidth: "100%",
                marginLeft: "auto",
                marginRight: "auto",
                marginTop: "1.5rem",
                marginBottom: "2rem",
                opacity: loaded ? 1 : 0,
                transform: loaded ? "translateY(0)" : "translateY(20px)",
                transition: "opacity 0.9s ease 0.6s, transform 0.9s ease 0.6s",
                paddingLeft: "1rem",
                paddingRight: "1rem",
              }}
            >
              Não é bug nem VPN. Plano direto em nosso chip exclusivo com as
              melhores operadoras do Brasil. Acesso premium, preço justo.
            </p>

            {/* CTA Buttons */}
            <div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center flex-wrap"
              style={{
                opacity: loaded ? 1 : 0,
                transform: loaded ? "translateY(0)" : "translateY(20px)",
                transition: "opacity 0.9s ease 0.8s, transform 0.9s ease 0.8s",
                marginBottom: "2rem",
              }}
            >
              <a
                href="#planos"
                className="btn-gold px-6 sm:px-8 py-3 sm:py-4 rounded-sm inline-flex items-center gap-2 text-center"
                style={{
                  textDecoration: "none",
                  fontSize: "clamp(0.9rem, 2vw, 1rem)",
                  fontFamily: "'Paytone One', sans-serif",
                  fontWeight: 400,
                }}
              >
                Ver Planos
              </a>
            </div>

            {/* Stats bar */}
            <div
              className="flex flex-col sm:flex-row gap-6 sm:gap-8 mt-10 sm:mt-14 pt-6 sm:pt-8 flex-wrap justify-center"
              style={{
                borderTop: "1px solid oklch(1 0 0 / 8%)",
                opacity: loaded ? 1 : 0,
                transition: "opacity 0.9s ease 1s",
              }}
            >
              {[
                { value: "3", unit: "Operadoras", desc: "Vivo, TIM e Claro" },
                { value: "87%", unit: "Cashback", desc: "Na indicação" },
                { value: "24h", unit: "Suporte", desc: "Sempre disponível" },
              ].map((stat) => (
                <div key={stat.unit} className="flex-1 min-w-[120px] sm:min-w-[140px]">
                  <div
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
                      fontWeight: 600,
                      color: "oklch(0.72 0.12 75)",
                      lineHeight: 1,
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Cinzel', serif",
                      fontSize: "clamp(0.5rem, 1.2vw, 0.7rem)",
                      letterSpacing: "0.2em",
                      color: "oklch(0.94 0.015 75)",
                      textTransform: "uppercase",
                      marginTop: "0.5rem",
                    }}
                  >
                    {stat.unit}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Lato', sans-serif",
                      fontSize: "clamp(0.65rem, 1.5vw, 0.85rem)",
                      color: "oklch(0.55 0.010 75)",
                      marginTop: "0.25rem",
                    }}
                  >
                    {stat.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="flex flex-col items-center gap-2 mt-8 sm:mt-12"
          style={{
            opacity: loaded ? 0.6 : 0,
            transition: "opacity 1s ease 1.5s",
          }}
        >
          <span
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "clamp(0.5rem, 1vw, 0.65rem)",
              letterSpacing: "0.3em",
              color: "oklch(0.72 0.12 75)",
              textTransform: "uppercase",
            }}
          >
            Scroll
          </span>
          <div
            className="w-px"
            style={{
              height: "clamp(20px, 5vh, 40px)",
              background:
                "linear-gradient(to bottom, oklch(0.72 0.12 75), transparent)",
              animation: "pulse 2s ease-in-out infinite",
            }}
          />
        </div>
      </section>
    </>
  );
}
