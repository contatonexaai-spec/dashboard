import { useState, useRef, useEffect } from "react";
import { Users, Target, MapPin, ChevronDown, RefreshCw, Search } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { weeklyLeadsChartMock as weeklyLeadsChart, regionDataMock as regionData } from "@/data/mock";
import CustomTooltip from "@/components/CustomTooltip";
import { AnimatedValue, NeonAccentLine, RingProgress } from "@/components/FuturisticEffects";

const periodoOptions = [
  "Últimos 7 dias",
  "Últimos 14 dias",
  "Últimos 30 dias",
  "Últimos 90 dias",
];

const allKpis = [
  {
    label: "TOTAL DE LEADS", value: 48, badge: "▲ +12%",
    icon: Users, iconClass: "icon-box", ghost: "01", color: "#A855F7", glowClass: "neon-glow",
    showProgress: true,
  },
  {
    label: "TAXA DE CONVERSÃO", value: 39.6, suffix: "%", badge: "▲ +5.2%",
    sub: "15 dias para fechar",
    icon: Target, iconClass: "icon-box", ghost: "02", color: "#A855F7", glowClass: "",
  },
];

const chartLegend = [
  { color: "#9333EA", label: "Qualificados", desc: "Leads com fit confirmado e prontos para proposta" },
  { color: "#d946ef", label: "Em progresso", desc: "Leads em negociação ativa com o agente" },
  { color: "#06b6d4", label: "Novos", desc: "Leads recém-captados nesta semana" },
];

const conversionItems = [
  { label: "Leads Qualificados", value: "36/48", color: "#06b6d4" },
  { label: "Tempo Médio Fechamento", value: "15 dias", color: "#eab308" },
  { label: "NPS Score", value: "92", color: "#22c55e" },
];

const DashboardView = () => {
  const maxRegion = Math.max(...regionData.map(r => r.count));
  const [periodo, setPeriodo] = useState("Últimos 7 dias");
  const [periodoOpen, setPeriodoOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const periodoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (periodoRef.current && !periodoRef.current.contains(e.target as Node)) setPeriodoOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const totalLeads = 48;
  const clientesAtivos = 19;
  const progressPct = (clientesAtivos / totalLeads) * 100;

  // Search filter for region data
  const filteredRegions = searchQuery
    ? regionData.filter(r => r.state.toLowerCase().includes(searchQuery.toLowerCase()))
    : regionData;

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex items-start justify-between animate-fade-in-up relative z-[320]">
        <div>
          <h1 className="font-heading text-[52px] leading-[1.05]">
            Dashboard{" "}
            <span className="text-gradient-neon">Nexa</span>
          </h1>
          <p className="mt-3 flex items-center gap-2" style={{ fontSize: 13, color: "rgba(255,255,255,0.25)" }}>
            <span className="text-gradient font-semibold">NEXA AI</span>
          </p>
        </div>
        <div className="flex items-center gap-3 mt-3 relative z-[340]">
          {/* Search */}
          <div
            className="flex items-center gap-2 px-3.5 py-2 rounded-full transition-all duration-300"
            style={{
              background: "rgba(8,8,16,0.6)",
              border: "1px solid rgba(255,255,255,0.06)",
              backdropFilter: "blur(20px)",
              minWidth: 180,
            }}
          >
            <Search className="w-3.5 h-3.5" style={{ color: "rgba(255,255,255,0.2)" }} />
            <input
              type="text"
              placeholder="Buscar..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="bg-transparent text-xs outline-none flex-1"
              style={{ color: "rgba(255,255,255,0.5)", caretColor: "#A855F7" }}
            />
          </div>

          <div className="relative z-[360]" ref={periodoRef}>
            <button
              onClick={() => setPeriodoOpen(!periodoOpen)}
              className="px-4 py-2.5 rounded-full text-xs font-medium transition-all duration-300 flex items-center gap-2"
              style={{
                background: "rgba(8,8,16,0.6)",
                border: "1px solid rgba(255,255,255,0.06)",
                color: "rgba(255,255,255,0.4)",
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
          <button
            className="p-2.5 rounded-full transition-all duration-300"
            style={{
              border: "1px solid rgba(255,255,255,0.06)",
              background: "rgba(8,8,16,0.6)",
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(147,51,234,0.25)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; }}
            title="Recarregar dados"
          >
            <RefreshCw className="w-4 h-4" style={{ color: "rgba(255,255,255,0.35)" }} />
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 gap-6">
        {allKpis.map((kpi, i) => (
          <div
            key={kpi.label}
            className="glass-card animate-fade-in-up"
            style={{ animationDelay: `${(i + 1) * 80}ms` }}
          >
            <NeonAccentLine color="purple" />
            <span className="ghost-number">{kpi.ghost}</span>

            <div className="flex items-start justify-between mb-5 relative z-10">
              <p className="section-label">{kpi.label}</p>
              <div className={kpi.iconClass}>
                <kpi.icon className="w-5 h-5" style={{ color: kpi.color }} />
              </div>
            </div>
            <div className={`font-heading text-[42px] leading-none relative z-10 ${kpi.glowClass}`} style={{ color: kpi.color }}>
              <AnimatedValue value={kpi.value} suffix={kpi.suffix} />
            </div>
            <div className="flex items-center gap-3 mt-4 relative z-10">
              <span className="badge-positive">{kpi.badge}</span>
              {kpi.showProgress ? (
                <div className="flex items-center gap-2 flex-1">
                  <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)" }}>Finalizados</span>
                  <div className="flex-1 h-[5px] rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${progressPct}%`,
                        background: "linear-gradient(90deg, #6B21A8, #9333EA, #A855F7)",
                        transition: "width 1s ease",
                      }}
                    />
                  </div>
                  <span style={{ fontSize: 11, color: "#A855F7", fontWeight: 600 }}>{clientesAtivos}/{totalLeads}</span>
                </div>
              ) : (
                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.25)" }}>{kpi.sub}</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid gap-6" style={{ gridTemplateColumns: "1.4fr 1fr" }}>
        <div className="glass-card animate-fade-in-up" style={{ animationDelay: "300ms" }}>
          <NeonAccentLine />
          <div className="flex items-center justify-between mb-7">
            <div>
              <p className="section-label mb-1">LEADS POR SEMANA</p>
              <p className="font-heading text-lg">Evolução Semanal</p>
            </div>
            <span className="badge-positive">▲ +84.2%</span>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={weeklyLeadsChart} barGap={2}>
              <defs>
                <linearGradient id="barGrad1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#9333EA" stopOpacity={1} />
                  <stop offset="100%" stopColor="#7C3AED" stopOpacity={0.6} />
                </linearGradient>
                <linearGradient id="barGrad2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#d946ef" stopOpacity={1} />
                  <stop offset="100%" stopColor="#d946ef" stopOpacity={0.5} />
                </linearGradient>
                <linearGradient id="barGrad3" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity={1} />
                  <stop offset="100%" stopColor="#06b6d4" stopOpacity={0.5} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.025)" vertical={false} />
              <XAxis dataKey="sem" tick={{ fill: "rgba(255,255,255,0.25)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "rgba(255,255,255,0.15)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="a" stackId="s" fill="url(#barGrad1)" name="Qualificados" />
              <Bar dataKey="b" stackId="s" fill="url(#barGrad2)" name="Em progresso" />
              <Bar dataKey="c" stackId="s" fill="url(#barGrad3)" radius={[6, 6, 0, 0]} name="Novos" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card animate-fade-in-up flex flex-col" style={{ animationDelay: "380ms" }}>
          <NeonAccentLine color="mixed" />
          <div className="mb-6">
            <p className="section-label mb-1">LEGENDA</p>
            <p className="font-heading text-lg">Evolução Semanal</p>
            <p className="text-xs mt-2" style={{ color: "rgba(255,255,255,0.35)" }}>
              Entenda o que cada cor representa nas barras semanais.
            </p>
          </div>
          <div className="flex flex-col gap-3 flex-1">
            {chartLegend.map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-3 p-3 rounded-xl"
                style={{
                  background: "rgba(255,255,255,0.015)",
                  border: "1px solid rgba(255,255,255,0.04)",
                }}
              >
                <span
                  className="w-3 h-3 rounded-full mt-1 flex-shrink-0"
                  style={{ background: item.color }}
                />
                <div className="flex-1">
                  <p className="text-sm font-heading" style={{ color: item.color }}>{item.label}</p>
                  <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.4)" }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Region + Conversion Ring */}

      <div className="grid gap-6" style={{ gridTemplateColumns: "1fr 1fr" }}>
        <div className="glass-card animate-fade-in-up" style={{ animationDelay: "450ms" }}>
          <NeonAccentLine color="mixed" />
          <div className="flex items-center gap-3 mb-7">
            <div className="icon-box" style={{ background: "rgba(6,182,212,0.1)", border: "1px solid rgba(6,182,212,0.2)" }}>
              <MapPin className="w-5 h-5" style={{ color: "#06b6d4" }} />
            </div>
            <div>
              <p className="font-heading text-base">Distribuição Regional</p>
              <p style={{ fontSize: 12, color: "rgba(255,255,255,0.25)" }}>Leads por estado · Brasil</p>
            </div>
          </div>
          <div className="space-y-4">
            {filteredRegions.map((r, i) => (
              <div key={r.state} className="flex items-center gap-4 animate-fade-in-up" style={{ animationDelay: `${500 + i * 60}ms` }}>
                <span className="w-10 text-xs font-bold" style={{ color: "rgba(255,255,255,0.5)" }}>{r.state}</span>
                <div className="flex-1 h-[6px] rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.03)" }}>
                  <div
                    className="h-full rounded-full progress-shimmer"
                    style={{
                      width: `${(r.count / maxRegion) * 100}%`,
                      background: "linear-gradient(90deg, #0e7490, #06b6d4, #22d3ee)",
                      transition: "width 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                    }}
                  />
                </div>
                <span className="text-sm font-heading w-12 text-right" style={{ color: "#06b6d4" }}>{r.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card animate-fade-in-up" style={{ animationDelay: "500ms" }}>
          <NeonAccentLine color="green" />
          <p className="section-label mb-1">PERFORMANCE</p>
          <p className="font-heading text-base mb-6">Resumo de Conversão</p>

          <div className="flex items-center justify-center gap-8 mb-6">
            <div className="text-center">
              <div className="flex items-center justify-center" style={{ width: 110, height: 110, margin: "0 auto" }}>
                <RingProgress value={39.6} size={110} strokeWidth={7} color="#eab308" />
              </div>
              <p className="text-xs mt-3" style={{ color: "rgba(255,255,255,0.3)" }}>Conversão</p>
              <p className="font-heading text-lg" style={{ color: "#eab308" }}>39.6%</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center" style={{ width: 110, height: 110, margin: "0 auto" }}>
                <RingProgress value={75} size={110} strokeWidth={7} color="#22c55e" />
              </div>
              <p className="text-xs mt-3" style={{ color: "rgba(255,255,255,0.3)" }}>Qualidade</p>
              <p className="font-heading text-lg" style={{ color: "#22c55e" }}>75%</p>
            </div>
          </div>

          <div className="space-y-3 mt-4">
            {conversionItems.map(item => (
              <div key={item.label} className="flex items-center justify-between py-2 px-3 rounded-xl" style={{ background: "rgba(255,255,255,0.015)", border: "1px solid rgba(255,255,255,0.03)" }}>
                <span className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>{item.label}</span>
                <span className="text-sm font-heading" style={{ color: item.color }}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
