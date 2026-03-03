/**
 * FEDERAL ASSOCIADOS — LUXURY NOIR CINEMATIC
 * Testimonials Section: Premium testimonial cards with gold star ratings,
 * particle background, and elegant quote typography.
 */

import { useScrollReveal } from "@/hooks/useScrollReveal";

const TESTIMONIALS_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663396922720/jeWV3zsBxpe6BEK3Why9Ap/testimonials-bg-NQJR9puvFPfhpYFHnNoZKr.webp";

const testimonials = [
  {
    name: "Wilian Henrique",
    initials: "WH",
    text: "Fiquei muito surpreso com a quantidade de benefícios, realmente vale muito a pena pois são bem mais em conta do que direto na operadora e com mais internet para usar.",
    stars: 5,
  },
  {
    name: "Elison Lustosa",
    initials: "EL",
    text: "Graças ao benefício do PBI, em menos de 3 anos consegui comprar meu carro que utilizo para instrumento de trabalho, realizei viagens e estou reformando minha casa.",
    stars: 5,
  },
  {
    name: "Nildo Magalhães",
    initials: "NM",
    text: "Além de usar dos benefícios comecei também realizar indicações dos planos e com menos de 5 meses consegui uma renda incrível!",
    stars: 5,
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="oklch(0.72 0.12 75)">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

function TestimonialCard({ t, index }: { t: typeof testimonials[0]; index: number }) {
  const ref = useScrollReveal(0.1);

  return (
    <div
      ref={ref}
      className="reveal luxury-card rounded-sm p-8 flex flex-col gap-5 relative overflow-hidden"
      style={{ transitionDelay: `${index * 0.15}s` }}
    >
      {/* Quote mark */}
      <div
        className="absolute top-4 right-6"
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "6rem",
          lineHeight: 1,
          color: "oklch(0.72 0.12 75 / 0.08)",
          fontWeight: 700,
          userSelect: "none",
        }}
      >
        "
      </div>

      <StarRating count={t.stars} />

      <p
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "1.15rem",
          fontWeight: 400,
          fontStyle: "italic",
          lineHeight: 1.75,
          color: "oklch(0.80 0.010 75)",
          flex: 1,
        }}
      >
        "{t.text}"
      </p>

      <div className="flex items-center gap-3 pt-4" style={{ borderTop: "1px solid oklch(1 0 0 / 6%)" }}>
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
          style={{
            background: "linear-gradient(135deg, oklch(0.72 0.12 75 / 0.2), oklch(0.72 0.12 75 / 0.05))",
            border: "1px solid oklch(0.72 0.12 75 / 0.3)",
            color: "oklch(0.82 0.10 78)",
            fontFamily: "'Cinzel', serif",
            fontSize: "0.7rem",
          }}
        >
          {t.initials}
        </div>
        <div>
          <div
            style={{
              fontFamily: "'Lato', sans-serif",
              fontSize: "0.9rem",
              fontWeight: 700,
              color: "oklch(0.90 0.010 75)",
            }}
          >
            {t.name}
          </div>
          <div
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "0.55rem",
              letterSpacing: "0.2em",
              color: "oklch(0.72 0.12 75)",
              textTransform: "uppercase",
            }}
          >
            Associado Federal
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  const titleRef = useScrollReveal(0.2);

  return (
    <section
      id="depoimentos"
      className="relative py-28 overflow-hidden"
      style={{ background: "oklch(0.095 0.005 60)" }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: `url(${TESTIMONIALS_BG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.095 0.005 60) 0%, transparent 30%, transparent 70%, oklch(0.095 0.005 60) 100%)",
        }}
      />

      <div className="container relative z-10">
        {/* Header */}
        <div ref={titleRef} className="reveal text-center mb-16">
          <div className="gold-divider mb-6">
            <span className="section-label">Depoimentos Reais</span>
          </div>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              fontWeight: 300,
              color: "oklch(0.94 0.015 75)",
              lineHeight: 1.1,
            }}
          >
            O que nossos{" "}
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
              associados
            </span>{" "}
            dizem
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.name} t={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
