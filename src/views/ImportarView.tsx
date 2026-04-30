import { Upload, Sparkles, Zap } from "lucide-react";

const ImportarView = () => {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-120px)]">
      <div className="max-w-[580px] w-full animate-fade-in-up">
        <div
          className="relative rounded-[28px] p-20 flex flex-col items-center text-center overflow-hidden"
          style={{
            border: "2px dashed rgba(147,51,234,0.2)",
            background: "rgba(10,10,18,0.4)",
            backdropFilter: "blur(24px)",
          }}
        >
          {/* Background glows */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(147,51,234,0.1), transparent 70%)", filter: "blur(50px)" }}
          />
          <div
            className="absolute top-0 right-0 w-48 h-48 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(107,33,168,0.08), transparent 70%)", filter: "blur(40px)" }}
          />

          <div
            className="relative w-20 h-20 rounded-[22px] flex items-center justify-center mb-8 animate-float"
            style={{
              background: "linear-gradient(135deg, rgba(147,51,234,0.15), rgba(107,33,168,0.1))",
              border: "1px solid rgba(147,51,234,0.2)",
              boxShadow: "0 0 40px rgba(147,51,234,0.15), 0 0 80px rgba(147,51,234,0.05)",
            }}
          >
            <Upload className="w-8 h-8" style={{ color: "#A855F7", filter: "drop-shadow(0 0 8px rgba(147,51,234,0.6))" }} />
            <Sparkles
              className="absolute -top-2 -right-2 w-5 h-5"
              style={{ color: "#C084FC", filter: "drop-shadow(0 0 4px rgba(192,132,252,0.6))" }}
            />
          </div>

          <h2 className="font-heading text-[30px] mb-3">
            Importar <span className="text-gradient-neon">conversas</span>
          </h2>
          <p className="text-sm mb-10 max-w-[340px]" style={{ color: "rgba(255,255,255,0.3)", lineHeight: 1.6 }}>
            Arraste arquivos CSV ou cole texto de conversas para análise inteligente com IA
          </p>
          <button className="glow-btn relative z-10 flex items-center gap-2">
            <Zap className="w-4 h-4" />
            SELECIONAR ARQUIVO
          </button>
          <p className="mt-6 text-xs" style={{ color: "rgba(255,255,255,0.15)" }}>
            Suporta CSV, TXT, JSON · Até 50MB
          </p>
        </div>
      </div>
    </div>
  );
};

export default ImportarView;
