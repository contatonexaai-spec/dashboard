import { useState, useMemo, useRef, useEffect } from "react";
import { Search, MessageSquare, UserCheck, X, ChevronDown } from "lucide-react";
import { NeonAccentLine } from "@/components/FuturisticEffects";
import { conversasMock } from "@/data/mock";
import { statusLabel, type Mensagem } from "@/types/dashboard";

const allStatuses = ["Todos os status", "Cliente", "Hot Lead", "Warm Lead", "Follow-up"];
const allCanais = ["Todos os canais", "WhatsApp", "Instagram"];
const allPeriodos = ["Período", "Hoje", "Ontem", "Últimos 7 dias", "Últimos 30 dias"];

const statusClass: Record<string, string> = {
  Cliente: "status-cliente",
  "Hot Lead": "status-hot",
  "Warm Lead": "status-warm",
  "Follow-up": "status-followup",
  Novo: "status-warm",
  Perdido: "status-followup",
};

const scoreColor = (score: number) => {
  if (score >= 80) return "#22c55e";
  if (score >= 60) return "#eab308";
  if (score >= 40) return "#f97316";
  return "#ef4444";
};

const FilterDropdown = ({
  options,
  value,
  onChange,
  openFilter,
  filterKey,
  setOpenFilter,
}: {
  options: string[];
  value: string;
  onChange: (v: string) => void;
  openFilter: string | null;
  filterKey: string;
  setOpenFilter: (k: string | null) => void;
}) => {
  const isOpen = openFilter === filterKey;
  return (
    <div className="relative">
      <button
        onClick={() => setOpenFilter(isOpen ? null : filterKey)}
        className="px-4 py-3.5 rounded-[16px] text-xs font-medium transition-all duration-300 flex items-center gap-1.5"
        style={{
          background: "rgba(8,8,16,0.6)",
          border: value !== options[0] ? "1px solid rgba(147,51,234,0.3)" : "1px solid rgba(255,255,255,0.04)",
          color: value !== options[0] ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.35)",
          backdropFilter: "blur(20px)",
        }}
      >
        {value} <ChevronDown className="w-3 h-3" />
      </button>
      {isOpen && (
        <div
          className="absolute top-full mt-2 left-0 min-w-[180px] rounded-[14px] py-2 z-[700] overflow-hidden"
          style={{
            background: "#0a0a12",
            border: "1px solid rgba(147,51,234,0.15)",
            boxShadow: "0 10px 40px rgba(0,0,0,0.7)",
          }}
        >
          {options.map((opt) => (
            <button
              key={opt}
              onClick={() => { onChange(opt); setOpenFilter(null); }}
              className="w-full text-left px-4 py-2.5 text-xs font-medium transition-all duration-200"
              style={{
                color: value === opt ? "#A855F7" : "rgba(255,255,255,0.4)",
                background: value === opt ? "rgba(147,51,234,0.08)" : "#0a0a12",
              }}
              onMouseEnter={(e) => { if (value !== opt) e.currentTarget.style.background = "rgba(147,51,234,0.06)"; }}
              onMouseLeave={(e) => { if (value !== opt) e.currentTarget.style.background = "#0a0a12"; }}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const ConversasView = () => {
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState("Todos os status");
  const [canalFilter, setCanalFilter] = useState("Todos os canais");
  const [periodoFilter, setPeriodoFilter] = useState("Período");
  const [openFilter, setOpenFilter] = useState<string | null>(null);
  const filtersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (filtersRef.current && !filtersRef.current.contains(e.target as Node)) setOpenFilter(null);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const filtered = useMemo(() => {
    return conversasMock.filter((c) => {
      if (!c.intervencaoHumana) return false;
      if (search) {
        const q = search.toLowerCase();
        if (!c.lead.nome.toLowerCase().includes(q) && !c.lead.empresa.toLowerCase().includes(q)) return false;
      }
      if (statusFilter !== "Todos os status" && statusLabel[c.status] !== statusFilter) return false;
      if (canalFilter !== "Todos os canais" && c.canal !== canalFilter.toLowerCase()) return false;
      if (periodoFilter !== "Período" && c.ultimaMensagem.data !== periodoFilter) {
        if (periodoFilter === "Hoje" && c.ultimaMensagem.data !== "Hoje") return false;
        if (periodoFilter === "Ontem" && c.ultimaMensagem.data !== "Ontem") return false;
        if (periodoFilter === "Últimos 7 dias") return true;
        if (periodoFilter === "Últimos 30 dias") return true;
      }
      return true;
    });
  }, [search, statusFilter, canalFilter, periodoFilter]);

  const groupMessages = (mensagens: Mensagem[]) => {
    const groups: { data: string; msgs: Mensagem[] }[] = [];
    mensagens.forEach((m) => {
      const last = groups[groups.length - 1];
      if (last && last.data === m.data) {
        last.msgs.push(m);
      } else {
        groups.push({ data: m.data, msgs: [m] });
      }
    });
    return groups;
  };

  return (
    <div className="space-y-7">
      <div className="animate-fade-in-up">
        <p className="text-gradient section-label" style={{ letterSpacing: "0.3em", marginBottom: 10 }}>✦ ATENDIMENTOS</p>
        <h1 className="font-heading text-[30px]" style={{ fontWeight: 800 }}>Conversas com intervenção humana</h1>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.3)", marginTop: 6 }}>Apenas conversas que precisaram da sua equipe assumir o atendimento</p>
      </div>

      {/* Search + Filters */}
      <div className="flex items-center gap-3 animate-fade-in-up relative z-[220]" style={{ animationDelay: "80ms" }} ref={filtersRef}>
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "rgba(147,51,234,0.4)" }} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por nome, telefone..."
            className="w-full pl-12 pr-4 py-3.5 rounded-[16px] text-sm outline-none transition-all duration-300"
            style={{
              background: "rgba(8,8,16,0.6)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.04)",
              color: "var(--text-primary)",
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = "rgba(147,51,234,0.3)";
              e.currentTarget.style.boxShadow = "0 0 30px rgba(147,51,234,0.08)";
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.04)";
              e.currentTarget.style.boxShadow = "none";
            }}
          />
        </div>
        <FilterDropdown options={allStatuses} value={statusFilter} onChange={setStatusFilter} openFilter={openFilter} filterKey="status" setOpenFilter={setOpenFilter} />
        <FilterDropdown options={allCanais} value={canalFilter} onChange={setCanalFilter} openFilter={openFilter} filterKey="canal" setOpenFilter={setOpenFilter} />
        <FilterDropdown options={allPeriodos} value={periodoFilter} onChange={setPeriodoFilter} openFilter={openFilter} filterKey="periodo" setOpenFilter={setOpenFilter} />
      </div>

      {/* Conversation List */}
      <div className="flex flex-col gap-3 animate-fade-in-up" style={{ animationDelay: "160ms" }}>
        {filtered.length === 0 && (
          <div className="premium-card p-8 text-center">
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.3)" }}>Nenhuma conversa encontrada com os filtros selecionados.</p>
          </div>
        )}
        {filtered.map((conversa, idx) => {
          const isExpanded = expandedId === conversa.id;
          const groups = groupMessages(conversa.mensagens);

          return (
            <div
              key={conversa.id}
              className="premium-card animate-fade-in-up"
              style={{
                padding: 0,
                animationDelay: `${200 + idx * 40}ms`,
                cursor: isExpanded ? "default" : "pointer",
              }}
              onClick={() => !isExpanded && setExpandedId(conversa.id)}
            >
              <NeonAccentLine color="mixed" />
              <div className="p-5">
                {/* Top row */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center font-heading text-sm"
                      style={{
                        background: "rgba(147,51,234,0.1)",
                        color: "#A855F7",
                        fontWeight: 700,
                      }}
                    >
                      {conversa.lead.iniciais}
                    </div>
                    <div>
                      <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{conversa.lead.nome}</p>
                      <p className="text-xs" style={{ color: "rgba(255,255,255,0.2)" }}>{conversa.lead.empresa}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span style={{ fontSize: 11, color: "rgba(255,255,255,0.2)" }}>{conversa.ultimaMensagem.hora}</span>
                    <span
                      className="px-2 py-0.5 rounded-full text-[10px] font-medium"
                      style={{
                        background: conversa.canal === "whatsapp" ? "rgba(34,197,94,0.1)" : "rgba(217,70,239,0.1)",
                        color: conversa.canal === "whatsapp" ? "#22c55e" : "#d946ef",
                        border: `1px solid ${conversa.canal === "whatsapp" ? "rgba(34,197,94,0.2)" : "rgba(217,70,239,0.2)"}`,
                      }}
                    >
                      {conversa.canal === "whatsapp" ? "WhatsApp" : "Instagram"}
                    </span>
                    {isExpanded && (
                      <button
                        onClick={(e) => { e.stopPropagation(); setExpandedId(null); }}
                        className="p-1 rounded-full transition-colors"
                        style={{ color: "rgba(255,255,255,0.3)" }}
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Summary row */}
                <div className="flex items-center gap-3 mt-3 flex-wrap">
                  <span className={statusClass[statusLabel[conversa.status]]}>{statusLabel[conversa.status]}</span>
                  <span className="text-xs" style={{ color: scoreColor(conversa.score), fontWeight: 600 }}>Score {conversa.score}</span>
                  <span className="flex items-center gap-1 text-xs" style={{ color: "rgba(255,255,255,0.25)" }}>
                    <MessageSquare className="w-3 h-3" /> {conversa.totalMensagens} msgs
                  </span>
                  {conversa.intervencaoHumana && (
                    <span className="flex items-center gap-1 text-xs" style={{ color: "#eab308" }}>
                      <UserCheck className="w-3 h-3" /> Intervenção humana
                    </span>
                  )}
                </div>

                {/* Preview or expanded */}
                {!isExpanded ? (
                  <p className="text-xs mt-3 truncate" style={{ color: "rgba(255,255,255,0.3)" }}>
                    {conversa.ultimaMensagem.texto}
                  </p>
                ) : (
                  <div className="mt-5 space-y-4">
                    {groups.map((group, gi) => (
                      <div key={gi}>
                        <div className="flex justify-center mb-3">
                          <span
                            className="px-3 py-1 rounded-full text-[10px]"
                            style={{ background: "rgba(255,255,255,0.03)", color: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.04)" }}
                          >
                            {group.data}
                          </span>
                        </div>
                        <div className="space-y-2.5">
                          {group.msgs.map((msg, mi) => {
                            const isLead = msg.remetente === "lead";
                            const isHumano = msg.remetente === "humano";
                            return (
                              <div key={mi} className={`flex ${isLead ? "justify-start" : "justify-end"}`}>
                                <div
                                  className="max-w-[75%] px-4 py-3 rounded-2xl"
                                  style={{
                                    background: isLead
                                      ? "rgba(255,255,255,0.03)"
                                      : isHumano
                                        ? "rgba(234,179,8,0.08)"
                                        : "rgba(147,51,234,0.08)",
                                    border: isLead
                                      ? "1px solid rgba(255,255,255,0.04)"
                                      : isHumano
                                        ? "1px solid rgba(234,179,8,0.15)"
                                        : "1px solid rgba(147,51,234,0.12)",
                                  }}
                                >
                                  {isHumano && (
                                    <p className="text-[10px] font-medium mb-1 flex items-center gap-1" style={{ color: "#eab308" }}>
                                      <UserCheck className="w-3 h-3" /> Humano
                                    </p>
                                  )}
                                  {!isLead && !isHumano && (
                                    <p className="text-[10px] font-medium mb-1" style={{ color: "#A855F7" }}>Agente IA</p>
                                  )}
                                  <p className="text-[13px] leading-relaxed" style={{ color: "rgba(255,255,255,0.7)" }}>{msg.texto}</p>
                                  <p className="text-[10px] mt-1.5 text-right" style={{ color: "rgba(255,255,255,0.15)" }}>{msg.hora}</p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ConversasView;
