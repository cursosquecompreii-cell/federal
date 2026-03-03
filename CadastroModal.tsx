/**
 * FEDERAL ASSOCIADOS — LUXURY NOIR CINEMATIC
 * Cadastro Modal: Opens iframe with cadastro form in elegant modal overlay.
 */

import { useEffect } from "react";

interface CadastroModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CadastroModal({ isOpen, onClose }: CadastroModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40"
        style={{
          background: "oklch(0 0 0 / 0.7)",
          backdropFilter: "blur(4px)",
        }}
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div
          className="relative w-full max-w-2xl rounded-sm overflow-hidden"
          style={{
            background: "oklch(0.11 0.005 60)",
            border: "1px solid oklch(0.72 0.12 75 / 0.3)",
            boxShadow: "0 20px 80px oklch(0 0 0 / 0.5)",
          }}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full transition-all duration-300"
            style={{
              background: "oklch(1 0 0 / 8%)",
              border: "1px solid oklch(1 0 0 / 15%)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "oklch(0.72 0.12 75 / 0.15)";
              (e.currentTarget as HTMLElement).style.borderColor = "oklch(0.72 0.12 75 / 0.4)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "oklch(1 0 0 / 8%)";
              (e.currentTarget as HTMLElement).style.borderColor = "oklch(1 0 0 / 15%)";
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="oklch(0.72 0.12 75)" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>

          {/* Header */}
          <div
            className="p-6 border-b"
            style={{ borderColor: "oklch(1 0 0 / 6%)" }}
          >
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1.75rem",
                fontWeight: 600,
                color: "oklch(0.94 0.015 75)",
              }}
            >
              Faça seu Cadastro
            </h2>
            <p
              style={{
                fontFamily: "'Lato', sans-serif",
                fontSize: "0.85rem",
                color: "oklch(0.60 0.010 75)",
                marginTop: "0.5rem",
              }}
            >
              Preencha o formulário abaixo para se tornar um associado Federal
            </p>
          </div>

          {/* Iframe Container */}
          <div style={{ height: "600px", overflow: "hidden" }}>
            <iframe
              src="https://cadastro.federalassociadoscadastro.com/?indicador=159140"
              style={{
                width: "100%",
                height: "100%",
                border: "none",
                display: "block",
              }}
              title="Cadastro Federal Associados"
              allow="payment"
            />
          </div>
        </div>
      </div>
    </>
  );
}
