/**
 * FEDERAL ASSOCIADOS — LUXURY NOIR CINEMATIC
 * FAQ Section: Elegant accordion with gold left border,
 * smooth expand animations.
 */

import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const faqs = [
  {
    q: "Vou receber um novo chip?",
    a: "Sim! Ao se tornar associado, você receberá um chip exclusivo da Federal Associados diretamente no seu endereço, sem custo de frete durante o período promocional. Também oferecemos a opção de e-SIM para ativação instantânea.",
  },
  {
    q: "Possui portabilidade de número?",
    a: "Sim, é possível realizar a portabilidade do seu número atual para o chip da Federal Associados. O processo é simples e pode ser solicitado durante o cadastro. A portabilidade é feita de forma automática, sem interrupção do serviço.",
  },
  {
    q: "Há permanências mínimas?",
    a: "Não! Todos os nossos planos são sem fidelidade e sem permanência mínima. Você tem total liberdade para cancelar quando quiser, sem multas ou cobranças adicionais.",
  },
  {
    q: "Quais são os meios de pagamento?",
    a: "Aceitamos PIX, boleto bancário e cartão de crédito (parcelamento disponível). O pagamento da mensalidade é feito de forma recorrente, garantindo a continuidade dos seus benefícios.",
  },
  {
    q: "Qual o custo da adesão?",
    a: "O custo de adesão varia conforme o plano escolhido. Durante o período promocional, o frete do chip é gratuito para todo o Brasil. Entre em contato com nossa equipe para obter informações detalhadas sobre o valor de adesão do plano de sua preferência.",
  },
  {
    q: "Qual o prazo de entrega do chip?",
    a: "O prazo de entrega do chip é de 5 a 10 dias úteis após a confirmação do pagamento, dependendo da sua localização. Para capitais e regiões metropolitanas, o prazo costuma ser menor. A opção de e-SIM permite ativação imediata.",
  },
  {
    q: "Posso comprar um chip e ativar em outro aparelho?",
    a: "Sim! O chip Federal Associados pode ser ativado em qualquer aparelho desbloqueado compatível com a operadora escolhida. Basta inserir o chip e seguir as instruções de ativação que serão enviadas por e-mail.",
  },
];

function FAQItem({ faq, index }: { faq: typeof faqs[0]; index: number }) {
  const [open, setOpen] = useState(false);
  const ref = useScrollReveal(0.05);

  return (
    <div
      ref={ref}
      className="reveal"
      style={{ transitionDelay: `${index * 0.07}s` }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left flex items-start justify-between gap-4 py-5 group"
        style={{
          background: "none",
          border: "none",
          borderBottom: `1px solid ${open ? "oklch(0.72 0.12 75 / 0.2)" : "oklch(1 0 0 / 6%)"}`,
          paddingTop: "1.25rem",
          paddingBottom: "1.25rem",
        }}
      >
        <div className="flex items-start gap-4">
          <div
            className="w-1 flex-shrink-0 mt-1 rounded-full transition-all duration-300"
            style={{
              height: open ? "1.5rem" : "1rem",
              background: open
                ? "linear-gradient(to bottom, oklch(0.72 0.12 75), oklch(0.82 0.10 78))"
                : "oklch(1 0 0 / 15%)",
            }}
          />
          <span
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "1.2rem",
              fontWeight: open ? 600 : 400,
              color: open ? "oklch(0.94 0.015 75)" : "oklch(0.75 0.010 75)",
              transition: "color 0.3s ease, font-weight 0.3s ease",
              lineHeight: 1.3,
            }}
          >
            {faq.q}
          </span>
        </div>
        <div
          className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full transition-all duration-300"
          style={{
            background: open ? "oklch(0.72 0.12 75 / 0.15)" : "oklch(1 0 0 / 5%)",
            border: `1px solid ${open ? "oklch(0.72 0.12 75 / 0.4)" : "oklch(1 0 0 / 8%)"}`,
            transform: open ? "rotate(45deg)" : "rotate(0deg)",
            marginTop: "0.1rem",
          }}
        >
          <svg
            width="10"
            height="10"
            viewBox="0 0 12 12"
            fill="none"
          >
            <path
              d="M6 2v8M2 6h8"
              stroke={open ? "oklch(0.82 0.10 78)" : "oklch(0.60 0.010 75)"}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </button>

      {/* Answer */}
      <div
        className="overflow-hidden transition-all duration-400"
        style={{ maxHeight: open ? "300px" : "0" }}
      >
        <p
          className="pl-5"
          style={{
            fontFamily: "'Lato', sans-serif",
            fontSize: "0.9rem",
            fontWeight: 300,
            lineHeight: 1.8,
            color: "oklch(0.60 0.010 75)",
            paddingTop: "0.75rem",
            paddingBottom: "1.25rem",
          }}
        >
          {faq.a}
        </p>
      </div>
    </div>
  );
}

export default function FAQSection() {
  const titleRef = useScrollReveal(0.2);

  return (
    <section
      id="faq"
      className="relative py-28"
      style={{ background: "oklch(0.085 0.005 60)" }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, oklch(0.72 0.12 75 / 0.3), transparent)",
        }}
      />

      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Left: Header */}
          <div className="lg:col-span-2">
            <div ref={titleRef} className="reveal lg:sticky lg:top-28">
              <div className="section-label mb-5">Tire suas Dúvidas</div>
              <h2
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(2.5rem, 4vw, 3.5rem)",
                  fontWeight: 300,
                  color: "oklch(0.94 0.015 75)",
                  lineHeight: 1.1,
                  marginBottom: "1.5rem",
                }}
              >
                Dúvidas{" "}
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
                  Frequentes
                </span>
              </h2>
              <p
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontSize: "0.9rem",
                  fontWeight: 300,
                  lineHeight: 1.75,
                  color: "oklch(0.55 0.010 75)",
                  marginBottom: "2rem",
                }}
              >
                Não encontrou o que procura? Nossa equipe está disponível 24 horas para te ajudar.
              </p>
              <a
                href="https://wa.me/5500000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-gold inline-flex items-center gap-2 px-6 py-3 rounded-sm"
                style={{ textDecoration: "none" }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Falar no WhatsApp
              </a>
            </div>
          </div>

          {/* Right: FAQ Items */}
          <div className="lg:col-span-3">
            {faqs.map((faq, i) => (
              <FAQItem key={faq.q} faq={faq} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
