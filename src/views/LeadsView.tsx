import { useState, useMemo, useRef, useEffect } from "react";
import { Search, ChevronDown, ChevronUp, Flame } from "lucide-react";
import { leadsMock } from "@/data/mock";
import { statusLabel, canalLabel, urgenciaLabel } from "@/types/dashboard";
import { NeonAccentLine } from "@/components/FuturisticEffects";

const statusClass: Record<string, string> = {
  Cliente: "status-cliente",
  "Hot Lead": "status-hot",
  "Warm Lead": "status-warm",
  "Follow-up": "status-followup",
  Novo: "status-warm",
  Perdido: "status-followup",
};

const formatBRL = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

const scoreColor = (score: number) => {
  if (score >= 80) return "#22c55e";
  if (score >= 60) return "#eab308";
  if (score >= 40) return "#f97316";
  return "#ef4444";
};

const allStatuses = ["Todos os status", "Cliente", "Hot Lead", "Warm Lead", "Follow-up"];
const allCanais = ["Todos os canais", "WhatsApp", "Instagram", "Email", "Site"];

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
    <div className="relative z-[220]">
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

const LeadsView = () => {
  const [search, setSearch] = useState("");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [statusFilter, setStatusFilter] = useState("Todos os status");
  const [canalFilter, setCanalFilter] = useState("Todos os canais");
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
    let result = [...leadsMock];
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(l => l.nome.toLowerCase().includes(q) || l.empresa.toLowerCase().includes(q));
    }
    if (statusFilter !== "Todos os status") result = result.filter(l => statusLabel[l.status] === statusFilter);
    if (canalFilter !== "Todos os canais") result = result.filter(l => canalLabel[l.canal] === canalFilter);
    result.sort((a, b) => sortDir === "desc" ? b.score - a.score : a.score - b.score);
    return result;
  }, [search, sortDir, statusFilter, canalFilter]);

  return (
    <div className="space-y-7">
      <div className="animate-fade-in-up">
        <p className="text-gradient section-label" style={{ letterSpacing: "0.3em", marginBottom: 10 }}>✦ PIPELINE</p>
        <h1 className="font-heading text-[36px]">Pipeline de <span className="text-gradient-neon">Leads</span></h1>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.25)", marginTop: 6 }}>48 leads · 19 clientes fechados</p>
      </div>

      {/* Search + Filters */}
      <div className="flex items-center gap-3 animate-fade-in-up relative z-[220]" style={{ animationDelay: "80ms" }} ref={filtersRef}>
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "rgba(147,51,234,0.4)" }} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Buscar leads por nome ou empresa..."
            className="w-full pl-12 pr-4 py-3.5 rounded-[16px] text-sm outline-none transition-all duration-300"
            style={{
              background: "rgba(8,8,16,0.6)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.04)",
              color: "var(--text-primary)",
            }}
            onFocus={e => {
              e.currentTarget.style.borderColor = "rgba(147,51,234,0.3)";
              e.currentTarget.style.boxShadow = "0 0 30px rgba(147,51,234,0.08)";
            }}
            onBlur={e => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.04)";
              e.currentTarget.style.boxShadow = "none";
            }}
          />
        </div>
        <FilterDropdown options={allStatuses} value={statusFilter} onChange={setStatusFilter} openFilter={openFilter} filterKey="status" setOpenFilter={setOpenFilter} />
        <FilterDropdown options={allCanais} value={canalFilter} onChange={setCanalFilter} openFilter={openFilter} filterKey="canal" setOpenFilter={setOpenFilter} />
      </div>

      {/* Table */}
      <div className="glass-card animate-fade-in-up relative z-0" style={{ padding: 0, animationDelay: "160ms" }}>
        <NeonAccentLine color="mixed" />
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                {[
                  "LEAD",
                  "STATUS",
                  <span key="score" className="cursor-pointer flex items-center gap-1" onClick={() => setSortDir(d => d === "desc" ? "asc" : "desc")}>
                    SCORE {sortDir === "desc" ? <ChevronDown className="w-3 h-3" style={{ color: "#A855F7" }} /> : <ChevronUp className="w-3 h-3" style={{ color: "#A855F7" }} />}
                  </span>,
                  "URGÊNCIA",
                  "VALOR",
                  "ÚLTIMA ATIVIDADE",
                ].map((h, i) => (
                  <th key={i} className="text-left px-6 py-5" style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.14em", color: "rgba(255,255,255,0.15)", fontWeight: 600 }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((lead, idx) => (
                <tr
                  key={lead.id}
                  className="transition-all duration-300 animate-fade-in-up"
                  style={{
                    borderBottom: "1px solid rgba(255,255,255,0.02)",
                    animationDelay: `${200 + idx * 40}ms`,
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = "rgba(147,51,234,0.03)";
                    e.currentTarget.style.boxShadow = "inset 0 0 60px rgba(147,51,234,0.02)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{lead.nome}</p>
                    <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.25)" }}>{lead.empresa}</p>
                  </td>
                  <td className="px-6 py-4"><span className={statusClass[statusLabel[lead.status]]}>{statusLabel[lead.status]}</span></td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2.5">
                      <span className="text-sm font-heading" style={{ color: scoreColor(lead.score), textShadow: `0 0 8px ${scoreColor(lead.score)}40` }}>{lead.score}</span>
                      <div className="w-[56px] h-[4px] rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.04)" }}>
                        <div className="h-full rounded-full progress-shimmer" style={{ width: `${lead.score}%`, background: scoreColor(lead.score), boxShadow: `0 0 6px ${scoreColor(lead.score)}40` }} />
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="flex items-center gap-1 text-xs font-medium" style={{ color: lead.urgencia === "alto" ? "#eab308" : lead.urgencia === "medio" ? "rgba(255,255,255,0.45)" : "rgba(255,255,255,0.3)" }}>
                      {lead.urgencia === "alto" && <Flame className="w-3 h-3" />}
                      {urgenciaLabel[lead.urgencia]}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium">{formatBRL(lead.valor_estimado)}</td>
                  <td className="px-6 py-4 text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>{lead.ultima_atividade}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-sm" style={{ color: "rgba(255,255,255,0.3)" }}>
                    Nenhum lead encontrado com os filtros selecionados.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default LeadsView;
