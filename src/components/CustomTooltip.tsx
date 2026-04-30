const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload) return null;
  return (
    <div className="recharts-custom-tooltip">
      <p className="text-xs font-medium mb-2" style={{ color: "rgba(255,255,255,0.5)" }}>{label}</p>
      {payload.map((entry: any, i: number) => (
        <div key={i} className="flex items-center gap-2 text-xs">
          <span className="w-2 h-2 rounded-full" style={{ background: entry.color }} />
          <span style={{ color: "rgba(255,255,255,0.5)" }}>{entry.name}:</span>
          <span className="font-semibold" style={{ color: entry.color }}>{entry.value}</span>
        </div>
      ))}
    </div>
  );
};

export default CustomTooltip;
