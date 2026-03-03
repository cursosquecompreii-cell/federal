/**
 * FEDERAL ASSOCIADOS — LUXURY NOIR CINEMATIC
 * Footer: Minimal luxury footer with logo, links, and WhatsApp CTA.
 */

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative py-16"
      style={{
        background: "oklch(0.07 0.005 60)",
        borderTop: "1px solid oklch(1 0 0 / 6%)",
      }}
    >
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-9 h-9 flex items-center justify-center text-sm font-bold"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.72 0.12 75), oklch(0.82 0.10 78))",
                  color: "oklch(0.085 0.005 60)",
                  fontFamily: "'Cinzel', serif",
                  clipPath:
                    "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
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
            </div>
            <p
              style={{
                fontFamily: "'Lato', sans-serif",
                fontSize: "0.85rem",
                fontWeight: 300,
                lineHeight: 1.75,
                color: "oklch(0.50 0.010 75)",
                maxWidth: "260px",
              }}
            >
              Planos exclusivos de internet e telefonia com benefícios premium para nossos associados.
            </p>
          </div>

          {/* Links */}
          <div>
            <div
              className="section-label mb-5"
              style={{ color: "oklch(0.72 0.12 75)" }}
            >
              Navegação
            </div>
            <div className="flex flex-col gap-3">
              {[
                ["Benefícios", "#beneficios"],
                ["Como Funciona", "#como-funciona"],
                ["Planos", "#planos"],
                ["Depoimentos", "#depoimentos"],
                ["FAQ", "#faq"],
              ].map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontSize: "0.85rem",
                    fontWeight: 300,
                    color: "oklch(0.55 0.010 75)",
                    textDecoration: "none",
                    transition: "color 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    (e.target as HTMLElement).style.color = "oklch(0.82 0.10 78)";
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLElement).style.color = "oklch(0.55 0.010 75)";
                  }}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <div
              className="section-label mb-5"
              style={{ color: "oklch(0.72 0.12 75)" }}
            >
              Contato
            </div>
            <p
              style={{
                fontFamily: "'Lato', sans-serif",
                fontSize: "0.85rem",
                fontWeight: 300,
                lineHeight: 1.75,
                color: "oklch(0.50 0.010 75)",
                marginBottom: "1.25rem",
              }}
            >
              Suporte disponível 24 horas por dia, 7 dias por semana.
            </p>
            <a
              href="https://wa.me/5500000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold inline-flex items-center gap-2 px-5 py-2.5 rounded-sm"
              style={{ textDecoration: "none" }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Falar no WhatsApp
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: "1px solid oklch(1 0 0 / 6%)" }}
        >
          <p
            style={{
              fontFamily: "'Lato', sans-serif",
              fontSize: "0.75rem",
              fontWeight: 300,
              color: "oklch(0.40 0.010 75)",
            }}
          >
            © {year} Federal Associados. Todos os direitos reservados.
          </p>
          <div
            className="flex items-center gap-2"
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "0.55rem",
              letterSpacing: "0.2em",
              color: "oklch(0.35 0.010 75)",
              textTransform: "uppercase",
            }}
          >
            <div
              className="w-1 h-1 rounded-full"
              style={{ background: "oklch(0.72 0.12 75)" }}
            />
            Planos Exclusivos para Associados
          </div>
        </div>
      </div>
    </footer>
  );
}
