/**
 * FEDERAL ASSOCIADOS — LUXURY NOIR CINEMATIC
 * Plans Section: Tabbed operator selection with premium plan cards,
 * gold featured card, elegant pricing typography.
 */

import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

type Plan = {
  gb: string;
  subtitle: string;
  price: string;
  features: string[];
  popular?: boolean;
};

type Operator = {
  name: string;
  key: string;
  color: string;
  note: string;
  plans: Plan[];
};

const operators: Operator[] = [
  {
    name: "Vivo",
    key: "vivo",
    color: "#9B59B6",
    note: "Após consumo navegue ilimitado em velocidade reduzida.",
    plans: [
      {
        gb: "40 GB",
        subtitle: "+ Ligações Ilimitadas",
        price: "49,90",
        features: [
          "Ligações ilimitadas",
          "Internet ilimitada após a franquia",
          "Sem permanência mínima",
          "Ingresso de cinema grátis",
          "Clube de descontos",
          "Indique e ganhe até 87%",
        ],
      },
      {
        gb: "80 GB",
        subtitle: "+ Ligações Ilimitadas",
        price: "69,90",
        popular: true,
        features: [
          "Ligações ilimitadas",
          "Internet ilimitada após a franquia",
          "Sem permanência mínima",
          "Ingresso de cinema grátis",
          "Clube de descontos",
          "Indique e ganhe até 87%",
        ],
      },
      {
        gb: "150 GB",
        subtitle: "+ Ligações Ilimitadas",
        price: "99,90",
        features: [
          "Ligações ilimitadas",
          "Internet ilimitada após a franquia",
          "Sem permanência mínima",
          "Ingresso de cinema grátis",
          "Clube de descontos",
          "Indique e ganhe até 87%",
        ],
      },
    ],
  },
  {
    name: "TIM",
    key: "tim",
    color: "#2980B9",
    note: "Após usar sua franquia, a internet continua funcionando a 128 kbps.",
    plans: [
      {
        gb: "100 GB",
        subtitle: "+ Ligações Ilimitadas",
        price: "69,90",
        features: [
          "Ligações ilimitadas",
          "Sem permanência mínima",
          "Ingresso de cinema grátis",
          "Clube de descontos",
          "Indique e ganhe até 87%",
        ],
      },
      {
        gb: "200 GB",
        subtitle: "Plano sem ligação",
        price: "159,90",
        popular: true,
        features: [
          "Sem permanência mínima",
          "Ingresso de cinema grátis",
          "Clube de descontos",
          "Indique e ganhe até 87%",
        ],
      },
      {
        gb: "300 GB",
        subtitle: "Plano sem ligação",
        price: "199,90",
        features: [
          "Sem permanência mínima",
          "Ingresso de cinema grátis",
          "Clube de descontos",
          "Indique e ganhe até 87%",
        ],
      },
    ],
  },
  {
    name: "Claro",
    key: "claro",
    color: "#E74C3C",
    note: "Após usar sua franquia, a internet continua funcionando a 128 kbps.",
    plans: [
      {
        gb: "80 GB",
        subtitle: "+ Ligações Ilimitadas",
        price: "69,90",
        features: [
          "Ligações ilimitadas",
          "Sem permanência mínima",
          "Ingresso de cinema grátis",
          "Clube de descontos",
          "Indique e ganhe até 87%",
        ],
      },
      {
        gb: "150 GB",
        subtitle: "+ Ligações Ilimitadas",
        price: "99,90",
        popular: true,
        features: [
          "Ligações ilimitadas",
          "Sem permanência mínima",
          "Ingresso de cinema grátis",
          "Clube de descontos",
          "Indique e ganhe até 87%",
        ],
      },
    ],
  },
];

function PlanCard({ plan, operatorName }: { plan: Plan; operatorName: string }) {
  return (
    <div
      className="relative rounded-sm p-7 flex flex-col transition-all duration-400"
      style={
        plan.popular
          ? {
              background:
                "linear-gradient(145deg, oklch(0.13 0.008 65), oklch(0.10 0.005 60))",
              border: "1px solid oklch(0.72 0.12 75 / 0.5)",
              boxShadow:
                "0 0 40px oklch(0.72 0.12 75 / 0.12), inset 0 1px 0 oklch(0.72 0.12 75 / 0.2)",
            }
          : {
              background: "oklch(0.11 0.005 60)",
              border: "1px solid oklch(1 0 0 / 6%)",
            }
      }
    >
      {/* Popular badge */}
      {plan.popular && (
        <div
          className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-semibold"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.72 0.12 75), oklch(0.82 0.10 78))",
            color: "oklch(0.085 0.005 60)",
            fontFamily: "'Cinzel', serif",
            fontSize: "0.6rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            whiteSpace: "nowrap",
          }}
        >
          Mais Popular
        </div>
      )}

      {/* Operator badge */}
      <div className="section-label mb-4">{operatorName}</div>

      {/* GB */}
      <div
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "3rem",
          fontWeight: 700,
          lineHeight: 1,
          color: plan.popular ? "oklch(0.82 0.10 78)" : "oklch(0.94 0.015 75)",
        }}
      >
        {plan.gb}
      </div>

      {/* Subtitle */}
      <div
        style={{
          fontFamily: "'Lato', sans-serif",
          fontSize: "0.8rem",
          color: "oklch(0.60 0.010 75)",
          marginTop: "0.25rem",
          marginBottom: "1.5rem",
        }}
      >
        {plan.subtitle}
      </div>

      {/* Price */}
      <div
        className="flex items-baseline gap-1 mb-6 pb-6"
        style={{
          borderBottom: `1px solid ${plan.popular ? "oklch(0.72 0.12 75 / 0.2)" : "oklch(1 0 0 / 6%)"}`,
        }}
      >
        <span
          style={{
            fontFamily: "'Lato', sans-serif",
            fontSize: "0.9rem",
            color: "oklch(0.60 0.010 75)",
          }}
        >
          R$
        </span>
        <span
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "3.5rem",
            fontWeight: 700,
            lineHeight: 1,
            color: plan.popular ? "oklch(0.82 0.10 78)" : "oklch(0.94 0.015 75)",
          }}
        >
          {plan.price.split(",")[0]}
        </span>
        <span
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "1.5rem",
            fontWeight: 500,
            color: plan.popular ? "oklch(0.72 0.12 75)" : "oklch(0.60 0.010 75)",
          }}
        >
          ,{plan.price.split(",")[1]}
        </span>
        <span
          style={{
            fontFamily: "'Lato', sans-serif",
            fontSize: "0.8rem",
            color: "oklch(0.50 0.010 75)",
            marginLeft: "2px",
          }}
        >
          /mês
        </span>
      </div>

      {/* Features */}
      <ul className="flex flex-col gap-3 flex-1 mb-7">
        {plan.features.map((f) => (
          <li key={f} className="flex items-center gap-3">
            <div
              className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
              style={{
                background: plan.popular
                  ? "oklch(0.72 0.12 75 / 0.15)"
                  : "oklch(1 0 0 / 5%)",
                border: `1px solid ${plan.popular ? "oklch(0.72 0.12 75 / 0.4)" : "oklch(1 0 0 / 10%)"}`,
              }}
            >
              <svg
                width="8"
                height="8"
                viewBox="0 0 12 12"
                fill="none"
              >
                <path
                  d="M2 6l3 3 5-5"
                  stroke={plan.popular ? "oklch(0.82 0.10 78)" : "oklch(0.60 0.010 75)"}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <span
              style={{
                fontFamily: "'Lato', sans-serif",
                fontSize: "0.85rem",
                fontWeight: 300,
                color: "oklch(0.70 0.010 75)",
              }}
            >
              {f}
            </span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <a
        href="https://wa.me/5500000000000"
        target="_blank"
        rel="noopener noreferrer"
        className={`${plan.popular ? "btn-gold" : "btn-outline-gold"} w-full py-3.5 rounded-sm flex items-center justify-center gap-2`}
        style={{ textDecoration: "none" }}
      >
        Quero esse Plano
      </a>
    </div>
  );
}

export default function PlansSection() {
  const [activeOp, setActiveOp] = useState("vivo");
  const titleRef = useScrollReveal(0.2);
  const currentOp = operators.find((o) => o.key === activeOp)!;

  return (
    <section
      id="planos"
      className="relative py-28"
      style={{ background: "oklch(0.085 0.005 60)" }}
    >
      <div className="container">
        {/* Section Header */}
        <div ref={titleRef} className="reveal text-center mb-14">
          <div className="gold-divider mb-6">
            <span className="section-label">Escolha seu Plano</span>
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
            Planos{" "}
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
              Exclusivos
            </span>
          </h2>
        </div>

        {/* Operator Tabs */}
        <div className="flex justify-center mb-12">
          <div
            className="flex gap-1 p-1 rounded-sm"
            style={{ background: "oklch(0.11 0.005 60)", border: "1px solid oklch(1 0 0 / 6%)" }}
          >
            {operators.map((op) => (
              <button
                key={op.key}
                onClick={() => setActiveOp(op.key)}
                className="px-7 py-2.5 rounded-sm transition-all duration-300"
                style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: "0.7rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  background:
                    activeOp === op.key
                      ? "linear-gradient(135deg, oklch(0.72 0.12 75), oklch(0.82 0.10 78))"
                      : "transparent",
                  color:
                    activeOp === op.key
                      ? "oklch(0.085 0.005 60)"
                      : "oklch(0.60 0.010 75)",
                  border: "none",
                }}
              >
                {op.name}
              </button>
            ))}
          </div>
        </div>

        {/* Operator Note */}
        <p
          className="text-center mb-10"
          style={{
            fontFamily: "'Lato', sans-serif",
            fontSize: "0.85rem",
            fontWeight: 300,
            color: "oklch(0.50 0.010 75)",
            fontStyle: "italic",
          }}
        >
          {currentOp.note}
        </p>

        {/* Plans Grid */}
        <div
          className={`grid gap-6 ${
            currentOp.plans.length === 2
              ? "grid-cols-1 md:grid-cols-2 max-w-2xl mx-auto"
              : "grid-cols-1 md:grid-cols-3"
          }`}
        >
          {currentOp.plans.map((plan) => (
            <PlanCard key={plan.gb} plan={plan} operatorName={currentOp.name} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className="text-center mt-16 p-10 rounded-sm"
          style={{
            background: "oklch(0.11 0.005 60)",
            border: "1px solid oklch(0.72 0.12 75 / 0.2)",
          }}
        >
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "1.5rem",
              fontWeight: 300,
              color: "oklch(0.75 0.010 75)",
              marginBottom: "1.25rem",
            }}
          >
            Gostou de algum plano e quer mais informações?
          </p>
          <a
            href="https://wa.me/5500000000000"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold inline-flex items-center gap-2 px-8 py-4 rounded-sm"
            style={{ textDecoration: "none" }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Falar com um Consultor
          </a>
        </div>
      </div>
    </section>
  );
}
