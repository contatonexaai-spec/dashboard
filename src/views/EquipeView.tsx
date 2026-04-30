import { sellers } from "@/data/mockData";
import { NeonAccentLine, AnimatedValue, RingProgress } from "@/components/FuturisticEffects";
import { Crown, TrendingUp } from "lucide-react";

const kpiColors = ["#A855F7", "#22c55e", "#eab308", "#7C3AED"];

const EquipeView = () => {
  return (
    <div className="space-y-7">
      <div className="animate-fade-in-up">
        <p className="text-gradient section-label" style={{ letterSpacing: "0.3em", marginBottom: 10 }}>✦ PERFORMANCE</p>
        <h1 className="font-heading text-[36px]">Performance da <span className="text-gradient-neon">Equipe</span></h1>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.25)", marginTop: 6 }}>5 vendedores · ciclo completo</p>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-4 gap-5">
        {[
          { label: "Vendedores Ativos", value: 5, color: "#A855F7", sub: "" },
          { label: "Melhor Conversão", value: 60, suffix: "%", color: "#22c55e", sub: "Ana Lima" },
          { label: "Maior Pipeline", value: 10, prefix: "R$ ", suffix: "K", color: "#eab308", sub: "Ana Lima" },
          { label: "Score Médio Top", value: 62, color: "#7C3AED", sub: "Juliana Rocha" },
        ].map((kpi, i) => (
          <div
            key={kpi.label}
            className="glass-card animate-fade-in-up"
            style={{ animationDelay: `${(i + 1) * 80}ms` }}
          >
            <NeonAccentLine color={i === 1 ? "green" : "purple"} />
            <div
              className="absolute -top-8 -right-8 w-24 h-24 rounded-full pointer-events-none"
              style={{ background: `radial-gradient(circle, ${kpi.color}10, transparent 70%)`, filter: "blur(20px)" }}
            />
            <p className="section-label mb-4">{kpi.label}</p>
            <div className="font-heading text-[32px]" style={{ color: kpi.color, textShadow: `0 0 12px ${kpi.color}40` }}>
              <AnimatedValue value={kpi.value} prefix={kpi.prefix} suffix={kpi.suffix} />
            </div>
            {kpi.sub && <p className="text-xs mt-2" style={{ color: "rgba(255,255,255,0.25)" }}>{kpi.sub}</p>}
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="glass-card animate-fade-in-up" style={{ padding: 0, animationDelay: "400ms" }}>
        <NeonAccentLine color="mixed" />
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
              {["VENDEDOR", "LEADS", "CLIENTES", "CONVERSÃO", "HOT", "RECEITA", "SCORE"].map(h => (
                <th key={h} className="text-left px-6 py-5" style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.14em", color: "rgba(255,255,255,0.12)", fontWeight: 600 }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sellers.map((s, idx) => (
              <tr
                key={s.name}
                className="transition-all duration-300 animate-fade-in-up"
                style={{ borderBottom: "1px solid rgba(255,255,255,0.02)", animationDelay: `${450 + idx * 60}ms` }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(147,51,234,0.03)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
              >
                <td className="px-6 py-4 text-sm font-medium flex items-center gap-2">
                  {idx === 0 && <Crown className="w-3.5 h-3.5" style={{ color: "#eab308", filter: "drop-shadow(0 0 4px rgba(234,179,8,0.5))" }} />}
                  {s.name}
                </td>
                <td className="px-6 py-4 text-sm">{s.leads}</td>
                <td className="px-6 py-4 text-sm font-heading" style={{ color: "#22c55e" }}>{s.clients}</td>
                <td className="px-6 py-4 text-sm font-heading" style={{ color: "#22c55e", textShadow: "0 0 6px rgba(34,197,94,0.3)" }}>{s.conversion}%</td>
                <td className="px-6 py-4 text-sm" style={{ color: s.hot > 0 ? "#ef4444" : "rgba(255,255,255,0.2)" }}>{s.hot > 0 && "🔥 "}{s.hot}</td>
                <td className="px-6 py-4 text-sm font-medium">{s.revenue}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-heading" style={{ color: s.score >= 55 ? "#22c55e" : "#eab308" }}>{s.score}</span>
                    <div className="w-[60px] h-[4px] rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.04)" }}>
                      <div className="h-full rounded-full progress-shimmer" style={{ width: `${s.score}%`, background: s.score >= 55 ? "linear-gradient(90deg, #22c55e, #16a34a)" : "#eab308", boxShadow: `0 0 6px ${s.score >= 55 ? 'rgba(34,197,94,0.3)' : 'rgba(234,179,8,0.3)'}` }} />
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mini seller cards */}
      <div className="grid grid-cols-5 gap-4">
        {sellers.map((s, i) => (
          <div key={s.name} className="glass-card animate-fade-in-up" style={{ animationDelay: `${600 + i * 80}ms`, padding: 22 }}>
            <NeonAccentLine color={i === 0 ? "green" : "purple"} />
            <p className="text-xs font-medium mb-1" style={{ color: "rgba(255,255,255,0.4)" }}>{s.name}</p>
            {i === 0 && <Crown className="w-3 h-3 mb-1" style={{ color: "#eab308" }} />}
            <p className="font-heading text-[28px] mb-3" style={{ color: kpiColors[i % kpiColors.length], textShadow: `0 0 10px ${kpiColors[i % kpiColors.length]}30` }}>{s.score}</p>
            <div className="h-[5px] rounded-full mb-4 overflow-hidden" style={{ background: "rgba(255,255,255,0.025)" }}>
              <div className="h-full rounded-full progress-shimmer" style={{ width: `${(s.leads / 14) * 100}%`, background: "linear-gradient(90deg, #6B21A8, #9333EA, #A855F7)", boxShadow: "0 0 8px rgba(147,51,234,0.3)" }} />
            </div>
            <div className="space-y-2">
              {[
                { label: "Clientes", count: s.clients, color: "#22c55e" },
                { label: "Hot", count: s.hot, color: "#ef4444" },
                { label: "Warm", count: s.warm, color: "#eab308" },
                { label: "Follow-up", count: s.followup, color: "rgba(255,255,255,0.3)" },
                { label: "Perdidos", count: s.lost, color: "rgba(255,255,255,0.12)" },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-2 text-[10px]">
                  <span className="w-[5px] h-[5px] rounded-full" style={{ background: item.color, boxShadow: `0 0 4px ${item.color}` }} />
                  <span style={{ color: "rgba(255,255,255,0.3)" }}>{item.label}</span>
                  <span className="ml-auto font-semibold" style={{ color: "rgba(255,255,255,0.45)" }}>{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EquipeView;
