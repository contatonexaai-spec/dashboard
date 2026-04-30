import { useState, useEffect, useRef } from "react";
import { Target, Users, MessageSquare, Percent, Bot, UserCheck, ChevronDown, UserX, Repeat, Flame, TrendingUp } from "lucide-react";
import { metricasAgenteMock, ciclosFunilMock } from "@/data/mock";
import type { CicloFunil } from "@/types/dashboard";

const periodoOptions = [
  "Últimos 7 dias",
  "Últimos 14 dias",
  "Últimos 30 dias",
  "Últimos 90 dias",
];

// Visual config (cores/ícones) por etapa — derivada do mock tipado.
type FollowVisual = {
  icon: typeof UserX;
  color: string;
};
const visualByEtapa: Record<string, FollowVisual> = {
  "Sem Follow Up": { icon: UserX, color: "rgba(255,255,255,0.5)" },
  "Follow Up 1": { icon: Repeat, color: "#3b82f6" },
  "Follow Up 2": { icon: Repeat, color: "#eab308" },
  "Follow Up 3": { icon: Repeat, color: "#22c55e" },
  "Follow Up 4": { icon: Repeat, color: "#22c55e" },
};

// Estimativas por etapa (finalizados/quentes) — derivam de CicloFunil + ajustes.
const followData = ciclosFunilMock.map((c: CicloFunil) => {
  const finalizados = Math.round((c.leads * c.conversao) / 100);
  // leads quentes: heurística simples para o painel — pode vir do banco depois.
  const quentes = c.etapa === "Follow Up 3" ? 6 : c.etapa.startsWith("Follow Up") ? 1 : 0;
  return {
    key: c.etapa.toLowerCase().replace(/\s+/g, "_"),
    label: c.etapa,
    icon: visualByEtapa[c.etapa]?.icon ?? Repeat,
    color: visualByEtapa[c.etapa]?.color ?? "#A855F7",
    total: c.leads,
    finalizados,
    quentes,
  };
});

const totalFinalizados = followData.reduce((s, r) => s + r.finalizados, 0);
const totalQuentes = followData.reduce((s, r) => s + r.quentes, 0);

const pct = (part: number, total: number) => (total === 0 ? 0 : Math.round((part / total) * 100));

const AgenteView = () => {
  const [activeTab, setActiveTab] = useState<"metricas" | "ciclos">("metricas");
  const [animateFunil, setAnimateFunil] = useState(false);
  const [periodo, setPeriodo] = useState("Últimos 7 dias");
  const [periodoOpen, setPeriodoOpen] = useState(false);
  const periodoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeTab === "ciclos") {
      setAnimateFunil(false);
      const t = setTimeout(() => setAnimateFunil(true), 100);
      return () => clearTimeout(t);
    }
  }, [activeTab]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (periodoRef.current && !periodoRef.current.contains(e.target as Node)) {
        setPeriodoOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex items-start justify-between animate-fade-in-up">
        <div>
          <p className="text-gradient section-label" style={{ letterSpacing: "0.3em", marginBottom: 10 }}>✦ FUNCIONAMENTO DO AGENTE</p>
          <h1 className="font-heading text-[30px]" style={{ fontWeight: 800 }}>Performance & Ciclos</h1>
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.3)", marginTop: 6 }}>Métricas de desempenho do agente de IA</p>
        </div>
        <div className="relative z-[220]" ref={periodoRef}>
          <button
            onClick={() => setPeriodoOpen(!periodoOpen)}
            className="px-4 py-3 rounded-[16px] text-xs font-medium transition-all duration-300 flex items-center gap-2"
            style={{
              background: "rgba(8,8,16,0.6)",
              border: "1px solid rgba(255,255,255,0.04)",
              color: "rgba(255,255,255,0.35)",
              backdropFilter: "blur(20px)",
            }}
          >
            {periodo}
            <ChevronDown className="w-3 h-3" />
          </button>
          {periodoOpen && (
            <div
              className="absolute right-0 top-full mt-2 rounded-[14px] py-2 z-[700] overflow-hidden"
              style={{
                background: "#0a0a12",
                border: "1px solid rgba(147,51,234,0.15)",
                boxShadow: "0 10px 40px rgba(0,0,0,0.7)",
                minWidth: 180,
              }}
            >
              {periodoOptions.map((opt) => (
                <button
                  key={opt}
                  onClick={() => { setPeriodo(opt); setPeriodoOpen(false); }}
                  className="w-full text-left px-4 py-2.5 text-xs font-medium transition-all duration-200"
                  style={{
                    color: periodo === opt ? "#A855F7" : "rgba(255,255,255,0.4)",
                    background: periodo === opt ? "rgba(147,51,234,0.08)" : "#0a0a12",
                  }}
                  onMouseEnter={(e) => { if (periodo !== opt) e.currentTarget.style.background = "rgba(147,51,234,0.06)"; }}
                  onMouseLeave={(e) => { if (periodo !== opt) e.currentTarget.style.background = "#0a0a12"; }}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center justify-center gap-2 animate-fade-in-up" style={{ animationDelay: "80ms" }}>
        {(["ciclos", "metricas"] as const).map((tab) => {
          const isActive = activeTab === tab;
          const label = tab === "metricas" ? "Métricas do Agente" : "Gestão de Ciclos";
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="px-6 py-2.5 rounded-full text-[13px] font-medium transition-all duration-300"
              style={{
                background: isActive
                  ? "linear-gradient(135deg, rgba(147,51,234,0.15), rgba(147,51,234,0.05))"
                  : "transparent",
                border: isActive
                  ? "1px solid rgba(147,51,234,0.2)"
                  : "1px solid rgba(255,255,255,0.06)",
                color: isActive ? "white" : "rgba(255,255,255,0.4)",
              }}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Tab: Métricas do Agente */}
      {activeTab === "metricas" && (
        <div className="space-y-5 animate-fade-in-up" style={{ animationDelay: "160ms" }}>
          <div className="grid grid-cols-2 gap-5">
            {[
              { label: "FINAL DE FUNIL", icon: Target, iconColor: "#A855F7", value: metricasAgenteMock.final_de_funil, valueColor: "#A855F7", desc: "Tempo até intervenção após final do funil", sub: `${metricasAgenteMock.final_de_funil_leads} leads analisados` },
              { label: "TEMPO ATÉ FINAL DE FUNIL", icon: Users, iconColor: "#06b6d4", value: metricasAgenteMock.tempo_ate_final, valueColor: "#06b6d4", desc: "Tempo médio do início até o final do funil", sub: `${metricasAgenteMock.tempo_ate_final_leads} leads analisados` },
              { label: "TEMPO MÉDIO DE CONVERSA", icon: MessageSquare, iconColor: "#eab308", value: metricasAgenteMock.tempo_medio_conversa, valueColor: "#eab308", desc: "Duração total do atendimento", sub: `${metricasAgenteMock.tempo_medio_conversa_atendimentos} atendimentos finalizados` },
              { label: "TAXA DE INTERVENÇÃO HUMANA", icon: Percent, iconColor: "#3b82f6", value: `${metricasAgenteMock.taxa_intervencao_humana}%`, valueColor: "#3b82f6", desc: "Conversas que precisaram de humano", sub: `${metricasAgenteMock.intervencoes} de ${metricasAgenteMock.total_leads} leads` },
            ].map((kpi, i) => (
              <div key={i} className="premium-card animate-fade-in-up" style={{ animationDelay: `${200 + i * 60}ms` }}>
                <div className="accent-top" />
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <p className="section-label" style={{ fontSize: 10, letterSpacing: "0.2em" }}>{kpi.label}</p>
                    <div className="icon-box" style={{ background: `${kpi.iconColor}15`, border: `1px solid ${kpi.iconColor}25` }}>
                      <kpi.icon className="w-[18px] h-[18px]" style={{ color: kpi.iconColor }} />
                    </div>
                  </div>
                  <p className="font-heading text-[38px]" style={{ fontWeight: 800, color: kpi.valueColor, textShadow: `0 0 20px ${kpi.valueColor}30` }}>
                    {kpi.value}
                  </p>
                  <p style={{ fontSize: 13, color: "rgba(255,255,255,0.35)", marginTop: 6 }}>{kpi.desc}</p>
                  <p style={{ fontSize: 12, color: "rgba(255,255,255,0.2)", marginTop: 2 }}>{kpi.sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Resumo de Performance */}
          <div className="premium-card animate-fade-in-up" style={{ animationDelay: "440ms" }}>
            <div className="accent-top" />
            <div className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="icon-box" style={{ background: "rgba(147,51,234,0.1)", border: "1px solid rgba(147,51,234,0.2)" }}>
                  <Bot className="w-[18px] h-[18px]" style={{ color: "#A855F7" }} />
                </div>
                <div>
                  <p className="font-heading text-[16px]" style={{ fontWeight: 700 }}>Resumo de Performance</p>
                  <p style={{ fontSize: 12, color: "rgba(255,255,255,0.25)" }}>Visão geral do funcionamento do agente</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-10">
                <div>
                  <p className="section-label mb-4" style={{ fontSize: 10, letterSpacing: "0.2em" }}>ANÁLISE DE TEMPO</p>
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <Target className="w-4 h-4" style={{ color: "#A855F7" }} />
                        <span style={{ fontSize: 13, color: "rgba(255,255,255,0.5)" }}>Final de Funil</span>
                      </div>
                      <span style={{ fontSize: 14, fontWeight: 600, color: "#A855F7" }}>1d 20h</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <Users className="w-4 h-4" style={{ color: "#06b6d4" }} />
                        <span style={{ fontSize: 13, color: "rgba(255,255,255,0.5)" }}>Tempo até Final de Funil</span>
                      </div>
                      <span style={{ fontSize: 14, fontWeight: 600, color: "#06b6d4" }}>18h 49m</span>
                    </div>
                  </div>
                </div>
                <div>
                  <p className="section-label mb-4" style={{ fontSize: 10, letterSpacing: "0.2em" }}>EFICIÊNCIA DO AGENTE</p>
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <MessageSquare className="w-4 h-4" style={{ color: "#eab308" }} />
                        <span style={{ fontSize: 13, color: "rgba(255,255,255,0.5)" }}>Tempo de Conversa</span>
                      </div>
                      <span style={{ fontSize: 14, fontWeight: 600, color: "#eab308" }}>1d 0h</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <UserCheck className="w-4 h-4" style={{ color: "#3b82f6" }} />
                        <span style={{ fontSize: 13, color: "rgba(255,255,255,0.5)" }}>Necessitou Humano</span>
                      </div>
                      <span style={{ fontSize: 14, fontWeight: 600, color: "#3b82f6" }}>35/379</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Gestão de Ciclos */}
      {activeTab === "ciclos" && (
        <div className="space-y-5 animate-fade-in-up" style={{ animationDelay: "160ms" }}>
          {/* Cards horizontais por etapa de Follow Up */}
          <div className="grid grid-cols-5 gap-4">
            {followData.map((row, i) => (
              <div
                key={row.key}
                className="premium-card animate-fade-in-up"
                style={{ animationDelay: `${200 + i * 60}ms` }}
              >
                <div className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <p
                      className="section-label"
                      style={{ fontSize: 9, letterSpacing: "0.18em", color: "rgba(255,255,255,0.35)", lineHeight: 1.3 }}
                    >
                      {row.label.toUpperCase()}
                    </p>
                    <row.icon className="w-4 h-4" style={{ color: row.color, opacity: 0.7 }} />
                  </div>
                  <p
                    className="font-heading text-[34px]"
                    style={{ fontWeight: 800, color: row.color, lineHeight: 1 }}
                  >
                    {row.total}
                  </p>
                  <div
                    className="mt-3 h-[3px] rounded-full overflow-hidden"
                    style={{ background: "rgba(255,255,255,0.04)" }}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-[1200ms] ease-out"
                      style={{
                        width: animateFunil ? `${Math.min(100, (row.total / 104) * 100)}%` : "0%",
                        background: row.color,
                        transitionDelay: `${i * 80}ms`,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Leads convertidos & Leads quentes por eficiência */}
          <div className="grid grid-cols-2 gap-5">
            {/* Leads Finalizados por Eficiência */}
            <div className="premium-card animate-fade-in-up" style={{ animationDelay: "440ms" }}>
              <div className="accent-top" />
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" style={{ color: "#22c55e" }} />
                    <p
                      className="section-label"
                      style={{ fontSize: 10, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}
                    >
                      LEADS CONVERTIDOS POR EFICIÊNCIA
                    </p>
                  </div>
                </div>
                <p className="font-heading text-[28px]" style={{ fontWeight: 800 }}>
                  {totalFinalizados}
                  <span style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", fontWeight: 500, marginLeft: 8 }}>
                    leads convertidos
                  </span>
                </p>
                <div className="flex flex-col gap-3 mt-5">
                  {followData.map((row) => {
                    const p = pct(row.finalizados, totalFinalizados);
                    return (
                      <div key={row.key} className="flex items-center gap-3">
                        <span style={{ fontSize: 12, color: "rgba(255,255,255,0.55)", minWidth: 110 }}>
                          {row.label}{" "}
                          <span style={{ color: "rgba(255,255,255,0.25)", fontSize: 11 }}>
                            ({row.finalizados}/{totalFinalizados})
                          </span>
                        </span>
                        <div
                          className="flex-1 h-[6px] rounded-full overflow-hidden"
                          style={{ background: "rgba(255,255,255,0.04)" }}
                        >
                          <div
                            className="h-full rounded-full transition-all duration-[1200ms] ease-out"
                            style={{
                              width: animateFunil ? `${p}%` : "0%",
                              background: "#22c55e",
                            }}
                          />
                        </div>
                        <span
                          className="text-xs font-medium"
                          style={{ color: p > 0 ? "#22c55e" : "rgba(255,255,255,0.3)", minWidth: 36, textAlign: "right" }}
                        >
                          {p}%
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Leads Quentes por Eficiência */}
            <div className="premium-card animate-fade-in-up" style={{ animationDelay: "500ms" }}>
              <div className="accent-top" />
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Flame className="w-4 h-4" style={{ color: "#eab308" }} />
                    <p
                      className="section-label"
                      style={{ fontSize: 10, letterSpacing: "0.18em", color: "rgba(255,255,255,0.5)" }}
                    >
                      LEADS QUENTES POR EFICIÊNCIA
                    </p>
                  </div>
                </div>
                <p className="font-heading text-[28px]" style={{ fontWeight: 800 }}>
                  {totalQuentes}
                  <span style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", fontWeight: 500, marginLeft: 8 }}>
                    leads quentes
                  </span>
                </p>
                <div className="flex flex-col gap-3 mt-5">
                  {followData.map((row) => {
                    const p = pct(row.quentes, totalQuentes);
                    return (
                      <div key={row.key} className="flex items-center gap-3">
                        <span style={{ fontSize: 12, color: "rgba(255,255,255,0.55)", minWidth: 110 }}>
                          {row.label}{" "}
                          <span style={{ color: "rgba(255,255,255,0.25)", fontSize: 11 }}>
                            ({row.quentes}/{totalQuentes})
                          </span>
                        </span>
                        <div
                          className="flex-1 h-[6px] rounded-full overflow-hidden"
                          style={{ background: "rgba(255,255,255,0.04)" }}
                        >
                          <div
                            className="h-full rounded-full transition-all duration-[1200ms] ease-out"
                            style={{
                              width: animateFunil ? `${p}%` : "0%",
                              background: "#eab308",
                            }}
                          />
                        </div>
                        <span
                          className="text-xs font-medium"
                          style={{ color: p > 0 ? "#eab308" : "rgba(255,255,255,0.3)", minWidth: 36, textAlign: "right" }}
                        >
                          {p}%
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AgenteView;
