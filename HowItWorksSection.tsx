/**
 * FEDERAL ASSOCIADOS — LUXURY NOIR CINEMATIC
 * How It Works Section: 4-step process with large gold numbers,
 * chip product image, and elegant connecting lines.
 */

import { useScrollReveal } from "@/hooks/useScrollReveal";

const CHIP_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663396922720/jeWV3zsBxpe6BEK3Why9Ap/chip-premium-JwzJipoj9UBzYHnogTSjcU.webp";

const steps = [
  {
    num: "01",
    title: "Faça seu Cadastro",
    desc: "Escolha o plano ideal para suas necessidades e faça seu cadastro em minutos, de qualquer lugar.",
  },
  {
    num: "02",
    title: "Pague a Adesão",
    desc: "Efetue o pagamento com segurança via PIX, boleto bancário ou cartão de crédito.",
  },
  {
    num: "03",
    title: "Receba seu Chip",
    desc: "Receba nosso chip exclusivo no conforto do seu endereço ou ative instantaneamente via e-SIM.",
  },
  {
    num: "04",
    title: "Comece a Aproveitar",
    desc: "Ative seu chip e comece a economizar imediatamente com todos os benefícios exclusivos.",
  },
];

export default function HowItWorksSection() {
  const titleRef = useScrollReveal(0.2);
  const imageRef = useScrollReveal(0.1);

  return (
    <section
      id="como-funciona"
      className="relative py-28 overflow-hidden"
      style={{ background: "oklch(0.095 0.005 60)" }}
    >
      {/* Top border line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, oklch(0.72 0.12 75 / 0.3), transparent)",
        }}
      />

      <div className="container">
        {/* Section Header */}
        <div ref={titleRef} className="reveal text-center mb-20">
          <div className="gold-divider mb-6">
            <span className="section-label">Simples e Rápido</span>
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
            Como{" "}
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
              Funciona?
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Steps */}
          <div className="flex flex-col gap-10">
            {steps.map((step, i) => (
                <div
                  key={step.num}
                  className="flex gap-6 items-start"
                >
                  {/* Number + line */}
                  <div className="flex flex-col items-center">
                    <div
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: "3rem",
                        fontWeight: 700,
                        lineHeight: 1,
                        background:
                          "linear-gradient(135deg, oklch(0.72 0.12 75), oklch(0.82 0.10 78))",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                        minWidth: "3rem",
                        textAlign: "center",
                      }}
                    >
                      {step.num}
                    </div>
                    {i < steps.length - 1 && (
                      <div
                        className="w-px flex-1 mt-2"
                        style={{
                          minHeight: "2.5rem",
                          background:
                            "linear-gradient(to bottom, oklch(0.72 0.12 75 / 0.3), transparent)",
                        }}
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div className="pt-1">
                    <h3
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: "1.5rem",
                        fontWeight: 600,
                        color: "oklch(0.94 0.015 75)",
                        marginBottom: "0.5rem",
                      }}
                    >
                      {step.title}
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
                      {step.desc}
                    </p>
                  </div>
                </div>
            ))}
          </div>

          {/* Chip Image */}
          <div
            ref={imageRef}
            className="reveal relative flex items-center justify-center"
          >
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, oklch(0.72 0.12 75 / 0.12), transparent 65%)",
              }}
            />
            <div
              className="relative rounded-sm overflow-hidden"
              style={{
                border: "1px solid oklch(0.72 0.12 75 / 0.2)",
                boxShadow:
                  "0 20px 80px oklch(0.72 0.12 75 / 0.15), 0 0 0 1px oklch(0.72 0.12 75 / 0.1)",
                maxWidth: "420px",
                width: "100%",
              }}
            >
              <img
                src={CHIP_IMG}
                alt="Chip Federal Associados"
                className="w-full h-auto block"
                style={{ aspectRatio: "4/3", objectFit: "cover" }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, oklch(0.095 0.005 60 / 0.8) 0%, transparent 50%)",
                }}
              />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div
                  style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: "1.1rem",
                    letterSpacing: "0.15em",
                    color: "oklch(0.82 0.10 78)",
                    textTransform: "uppercase",
                    fontWeight: 600,
                    marginBottom: "0.5rem",
                  }}
                >
                  Chip Exclusivo
                </div>
                <p
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "1.25rem",
                    fontWeight: 500,
                    color: "oklch(0.94 0.015 75)",
                  }}
                >
                  Entregue em todo o Brasil
                </p>
                <div
                  className="flex items-center gap-2 mt-2"
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontSize: "0.8rem",
                    color: "oklch(0.72 0.12 75)",
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Frete grátis no período promocional
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom border line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, oklch(0.72 0.12 75 / 0.3), transparent)",
        }}
      />
    </section>
  );
}
