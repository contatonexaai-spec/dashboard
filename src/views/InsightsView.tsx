import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { objections, buyerProfiles, channelConversion, segments, buyingSignals, scoreByStatus } from "@/data/mockData";
import CustomTooltip from "@/components/CustomTooltip";
import { NeonAccentLine } from "@/components/FuturisticEffects";

const InsightsView = () => {
  return (
    <div className="space-y-7">
      <div className="animate-fade-in-up">
        <p className="text-gradient section-label" style={{ letterSpacing: "0.3em", marginBottom: 10 }}>✦ ANÁLISE</p>
        <h1 className="font-heading text-[36px]">Insights <span className="text-gradient-neon">Inteligentes</span></h1>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Objections */}
        <div className="glass-card animate-fade-in-up" style={{ animationDelay: "80ms" }}>
          <NeonAccentLine />
          <p className="section-label mb-1">OBJEÇÕES</p>
          <p className="font-heading text-base mb-6">Frequência de Objeções</p>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={objections} layout="vertical" barSize={14}>
              <XAxis type="number" tick={{ fill: "rgba(255,255,255,0.15)", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis dataKey="name" type="category" tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }} axisLine={false} tickLine={false} width={140} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" radius={[0, 8, 8, 0]} name="Contagem">
                {objections.map((o, i) => (
                  <Cell key={i} fill={o.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Buyer Profiles */}
        <div className="glass-card animate-fade-in-up" style={{ animationDelay: "160ms" }}>
          <NeonAccentLine color="mixed" />
          <p className="section-label mb-1">PERFIS</p>
          <p className="font-heading text-base mb-6">Perfis de Compradores</p>
          <div className="space-y-4">
            {buyerProfiles.map((p, i) => (
              <div key={p.name} className="flex items-center gap-3 animate-fade-in-up" style={{ animationDelay: `${200 + i * 50}ms` }}>
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: p.color, boxShadow: `0 0 8px ${p.color}40` }} />
                <span className="text-sm flex-1" style={{ color: "rgba(255,255,255,0.5)" }}>{p.name}</span>
                <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.04)" }} />
                <span className="text-sm font-heading w-6 text-right" style={{ color: p.color }}>{p.count}</span>
                <span className="text-xs w-14 text-right" style={{ color: "rgba(255,255,255,0.2)" }}>({p.pct}%)</span>
              </div>
            ))}
          </div>
        </div>

        {/* Channel Conversion */}
        <div className="glass-card animate-fade-in-up" style={{ animationDelay: "240ms" }}>
          <NeonAccentLine color="green" />
          <p className="section-label mb-1">CANAIS</p>
          <p className="font-heading text-base mb-6">Conversão por Canal</p>
          <div className="space-y-5">
            {channelConversion.map((c, i) => (
              <div key={c.name} className="animate-fade-in-up" style={{ animationDelay: `${300 + i * 50}ms` }}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>{c.name}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs" style={{ color: "rgba(255,255,255,0.2)" }}>{c.converted}/{c.total}</span>
                    <span className="text-xs font-heading" style={{ color: c.color, textShadow: `0 0 6px ${c.color}40` }}>{c.pct}%</span>
                  </div>
                </div>
                <div className="h-[5px] rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.025)" }}>
                  <div className="h-full rounded-full progress-shimmer" style={{ width: `${Math.max(c.pct, 3)}%`, background: c.color, boxShadow: `0 0 8px ${c.color}30`, transition: "width 0.8s ease" }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Segments */}
        <div className="glass-card animate-fade-in-up" style={{ animationDelay: "320ms" }}>
          <NeonAccentLine />
          <p className="section-label mb-1">SEGMENTOS</p>
          <p className="font-heading text-base mb-6">Segmentos com Maior Volume</p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={segments} barSize={28}>
              <defs>
                {segments.map((s, i) => (
                  <linearGradient key={i} id={`segGrad${i}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={s.color} stopOpacity={1} />
                    <stop offset="100%" stopColor={s.color} stopOpacity={0.4} />
                  </linearGradient>
                ))}
              </defs>
              <XAxis dataKey="name" tick={{ fill: "rgba(255,255,255,0.25)", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "rgba(255,255,255,0.15)", fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" radius={[8, 8, 0, 0]} name="Volume">
                {segments.map((_, i) => (
                  <Cell key={i} fill={`url(#segGrad${i})`} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Buying Signals */}
        <div className="glass-card animate-fade-in-up" style={{ animationDelay: "400ms" }}>
          <NeonAccentLine color="green" />
          <p className="section-label mb-1">SINAIS</p>
          <p className="font-heading text-base mb-6">Sinais de Compra</p>
          <div className="space-y-5">
            {buyingSignals.map((s, i) => (
              <div key={s.name} className="animate-fade-in-up" style={{ animationDelay: `${450 + i * 50}ms` }}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>{s.name}</span>
                  <span className="text-sm font-heading neon-glow-green" style={{ color: "#22c55e" }}>{s.count}</span>
                </div>
                <div className="h-[5px] rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.025)" }}>
                  <div className="h-full rounded-full progress-shimmer" style={{ width: `${(s.count / 22) * 100}%`, background: "linear-gradient(90deg, #22c55e, #16a34a)", boxShadow: "0 0 8px rgba(34,197,94,0.3)", transition: "width 0.8s ease" }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Score by Status */}
        <div className="glass-card animate-fade-in-up" style={{ animationDelay: "480ms" }}>
          <NeonAccentLine color="mixed" />
          <p className="section-label mb-1">SCORES</p>
          <p className="font-heading text-base mb-6">Score Médio por Status</p>
          <div className="space-y-5">
            {scoreByStatus.map((s, i) => (
              <div key={s.name} className="animate-fade-in-up" style={{ animationDelay: `${530 + i * 50}ms` }}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm flex items-center gap-2" style={{ color: "rgba(255,255,255,0.5)" }}>
                    <span className="w-2 h-2 rounded-full" style={{ background: s.color, boxShadow: `0 0 6px ${s.color}40` }} />
                    {s.name}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-heading" style={{ color: s.color, textShadow: `0 0 6px ${s.color}40` }}>{s.score}</span>
                    <span className="text-xs" style={{ color: "rgba(255,255,255,0.2)" }}>({s.count})</span>
                  </div>
                </div>
                <div className="h-[5px] rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.025)" }}>
                  <div className="h-full rounded-full progress-shimmer" style={{ width: `${s.score}%`, background: s.color, boxShadow: `0 0 8px ${s.color}30`, transition: "width 0.8s ease" }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InsightsView;
