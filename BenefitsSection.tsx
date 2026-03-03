/**
 * FEDERAL ASSOCIADOS — LUXURY NOIR CINEMATIC
 * Benefits Section: Asymmetric grid with gold icon cards,
 * Art Deco background pattern.
 */

import { useScrollReveal } from "@/hooks/useScrollReveal";

const BENEFITS_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663396922720/jeWV3zsBxpe6BEK3Why9Ap/benefits-bg-FNhaLyacJ7FGSSFEuT2KFU.webp";

const benefits = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
      </svg>
    ),
    title: "Mais Gigas na sua Operadora",
    desc: "Cansado de fazer recargas toda semana? Sendo nosso associado, aproveite mais gigas na sua operadora favorita e navegue sem preocupações.",
    highlight: false,
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    title: "Ligações Ilimitadas",
    desc: "Faça e receba chamadas para qualquer pessoa, em qualquer lugar do Brasil. Sem limites, sem surpresas na fatura.",
    highlight: true,
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
      </svg>
    ),
    title: "Ingresso Grátis no Cinema",
    desc: "Todo mês, você ganha um ingresso para aproveitar seus filmes favoritos de graça. Diversão garantida com a Federal.",
    highlight: false,
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Descontos Exclusivos",
    desc: "Economize em postos de combustível, farmácias, academias, clínicas odontológicas e muito mais com descontos exclusivos.",
    highlight: false,
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: "Cashback de até 87%",
    desc: "Indique amigos e receba 87% da taxa de adesão + 10% a 20% em cada fatura mensal paga pelo seu indicado.",
    highlight: true,
  },
];

function BenefitCard({ benefit, index }: { benefit: typeof benefits[0]; index: number }) {
  const ref = useScrollReveal(0.1);

  return (
    <div
      ref={ref}
      className="reveal luxury-card rounded-sm p-7 relative overflow-hidden"
      style={{
        transitionDelay: `${index * 0.1}s`,
        ...(benefit.highlight && {
          background: "linear-gradient(145deg, oklch(0.13 0.008 65), oklch(0.10 0.005 60))",
          border: "1px solid oklch(0.72 0.12 75 / 0.3)",
        }),
      }}
    >
      {benefit.highlight && (
        <div
          className="absolute top-0 right-0 w-24 h-24 rounded-full"
          style={{
            background: "radial-gradient(circle, oklch(0.72 0.12 75 / 0.08), transparent 70%)",
            transform: "translate(30%, -30%)",
          }}
        />
      )}

      {/* Icon */}
      <div
        className="w-14 h-14 flex items-center justify-center rounded-sm mb-5"
        style={{
          background: benefit.highlight
            ? "linear-gradient(135deg, oklch(0.72 0.12 75 / 0.2), oklch(0.72 0.12 75 / 0.05))"
            : "oklch(1 0 0 / 4%)",
          border: `1px solid ${benefit.highlight ? "oklch(0.72 0.12 75 / 0.4)" : "oklch(1 0 0 / 6%)"}`,
          color: benefit.highlight ? "oklch(0.82 0.10 78)" : "oklch(0.65 0.08 75)",
        }}
      >
        {benefit.icon}
      </div>

      <h3
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "1.35rem",
          fontWeight: 600,
          color: "oklch(0.94 0.015 75)",
          marginBottom: "0.75rem",
          lineHeight: 1.2,
        }}
      >
        {benefit.title}
      </h3>
      <p
        style={{
          fontFamily: "'Lato', sans-serif",
          fontSize: "0.9rem",
          fontWeight: 300,
          lineHeight: 1.75,
          color: "oklch(0.60 0.010 75)",
        }}
      >
        {benefit.desc}
      </p>

      {benefit.highlight && (
        <div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, oklch(0.72 0.12 75 / 0.5), transparent)",
          }}
        />
      )}
    </div>
  );
}

export default function BenefitsSection() {
  const titleRef = useScrollReveal(0.2);

  return (
    <section
      id="beneficios"
      className="relative py-28 overflow-hidden"
      style={{ background: "oklch(0.085 0.005 60)" }}
    >
      {/* Background art deco pattern */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url(${BENEFITS_BG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.085 0.005 60) 0%, transparent 20%, transparent 80%, oklch(0.085 0.005 60) 100%)",
        }}
      />

      <div className="container relative z-10">
        {/* Section Header */}
        <div ref={titleRef} className="reveal text-center mb-16">
          <div className="gold-divider mb-6">
            <span className="section-label">Exclusivo para Associados</span>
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
            Imagine ter{" "}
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
              tudo isso
            </span>{" "}
            em um único plano
          </h2>
        </div>

        {/* Benefits Grid — asymmetric */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {benefits.slice(0, 3).map((b, i) => (
            <BenefitCard key={b.title} benefit={b} index={i} />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5 max-w-3xl mx-auto">
          {benefits.slice(3).map((b, i) => (
            <BenefitCard key={b.title} benefit={b} index={i + 3} />
          ))}
        </div>
      </div>
    </section>
  );
}
