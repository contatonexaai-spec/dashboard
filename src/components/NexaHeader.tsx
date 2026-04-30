import { useState, useRef, useEffect } from "react";
import { Bell, Sun, Moon, Settings, Activity, Search, Check } from "lucide-react";

const mockNotifications = [
  { id: 1, text: "Novo lead: Thiago Ramos quer fechar contrato", time: "2 min atrás", read: false },
  { id: 2, text: "Carlos Henrique solicitou intervenção humana", time: "15 min atrás", read: false },
  { id: 3, text: "Mariana Figueiredo assinou o contrato", time: "1h atrás", read: false },
  { id: 4, text: "Meta semanal de leads atingida: 48/45", time: "3h atrás", read: true },
  { id: 5, text: "Agente IA atualizou ciclo de Negociação", time: "5h atrás", read: true },
];

interface NexaHeaderProps {
  viewName: string;
  darkMode?: boolean;
  onToggleDarkMode?: () => void;
}

const NexaHeader = ({ viewName, darkMode = true, onToggleDarkMode }: NexaHeaderProps) => {
  const [notifOpen, setNotifOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [notifications, setNotifications] = useState(mockNotifications);
  const [searchQuery, setSearchQuery] = useState("");
  const notifRef = useRef<HTMLDivElement>(null);
  const settingsRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  // Settings state
  const [pushNotif, setPushNotif] = useState(true);
  const [soundAlerts, setSoundAlerts] = useState(false);
  const [dailyEmail, setDailyEmail] = useState(true);
  const [compactMode, setCompactMode] = useState(false);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
      if (settingsRef.current && !settingsRef.current.contains(e.target as Node)) setSettingsOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Apply compact mode
  useEffect(() => {
    document.documentElement.classList.toggle("compact-mode", compactMode);
  }, [compactMode]);

  const markAllRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));

  const bgHeader = darkMode ? "rgba(5,5,8,0.8)" : "rgba(255,255,255,0.85)";
  const borderHeader = darkMode ? "1px solid rgba(147,51,234,0.04)" : "1px solid rgba(0,0,0,0.06)";
  const textColor = darkMode ? "rgba(255,255,255,0.45)" : "rgba(0,0,0,0.6)";
  const iconColor = darkMode ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.4)";
  const searchBg = darkMode ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.04)";
  const searchBorder = darkMode ? "1px solid rgba(255,255,255,0.06)" : "1px solid rgba(0,0,0,0.08)";
  const dropdownBg = darkMode ? "#0a0a12" : "hsl(var(--background))";
  const dropdownBorder = darkMode ? "1px solid rgba(147,51,234,0.15)" : "1px solid rgba(0,0,0,0.1)";
  const btnBorder = darkMode ? "1px solid rgba(255,255,255,0.04)" : "1px solid rgba(0,0,0,0.06)";
  const btnBg = darkMode ? "rgba(255,255,255,0.01)" : "rgba(0,0,0,0.02)";

  return (
    <header
      className="sticky top-0 z-[400] h-[60px] flex items-center justify-between px-7 transition-colors duration-300"
      style={{
        background: bgHeader,
        backdropFilter: "blur(24px) saturate(1.4)",
        borderBottom: borderHeader,
      }}
    >
      <div className="flex items-center gap-3">
        <Activity className="w-4 h-4" style={{ color: "rgba(147,51,234,0.4)" }} />
        <span style={{ fontSize: 14, fontWeight: 600, color: textColor }}>
          {viewName}
        </span>
      </div>
      <div className="flex items-center gap-3">
        {/* Search */}
        <div
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-full transition-all duration-300"
          style={{ background: searchBg, border: searchBorder, minWidth: 200 }}
        >
          <Search className="w-3.5 h-3.5" style={{ color: iconColor }} />
          <input
            type="text"
            placeholder="Buscar..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="bg-transparent text-xs outline-none flex-1"
            style={{ color: textColor, caretColor: "#A855F7" }}
          />
        </div>

        <div className="w-px h-5 mx-1" style={{ background: darkMode ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.06)" }} />

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => { setNotifOpen(!notifOpen); setSettingsOpen(false); }}
            title="Notificações"
            className="p-2.5 rounded-[12px] transition-all duration-300 relative"
            style={{ border: btnBorder, background: notifOpen ? "rgba(147,51,234,0.08)" : btnBg }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(147,51,234,0.25)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = darkMode ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.06)"; }}
          >
            <Bell className="w-4 h-4" style={{ color: iconColor }} />
            {unreadCount > 0 && (
              <span
                className="absolute -top-0.5 -right-0.5 w-[16px] h-[16px] rounded-full flex items-center justify-center text-[9px] font-bold text-white"
                style={{ background: "#ef4444", boxShadow: "0 0 6px rgba(239,68,68,0.5)" }}
              >
                {unreadCount}
              </span>
            )}
          </button>
          {notifOpen && (
            <div
              className="absolute right-0 top-full mt-2 rounded-[14px] z-[700] overflow-hidden"
              style={{ background: dropdownBg, border: dropdownBorder, boxShadow: "0 10px 40px rgba(0,0,0,0.7)", width: 340 }}
            >
              <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: darkMode ? "1px solid rgba(255,255,255,0.04)" : "1px solid rgba(0,0,0,0.06)" }}>
                <span className="text-xs font-semibold" style={{ color: textColor }}>Notificações</span>
                {unreadCount > 0 && (
                  <button onClick={markAllRead} className="text-[10px] font-medium flex items-center gap-1" style={{ color: "#A855F7" }}>
                    <Check className="w-3 h-3" /> Marcar tudo como lido
                  </button>
                )}
              </div>
              <div className="max-h-[300px] overflow-y-auto" style={{ background: dropdownBg }}>
                {notifications.map(n => (
                  <div
                    key={n.id}
                    className="px-4 py-3 transition-all duration-200 cursor-pointer"
                    style={{
                      borderBottom: darkMode ? "1px solid rgba(255,255,255,0.02)" : "1px solid rgba(0,0,0,0.03)",
                      background: n.read ? dropdownBg : darkMode ? "rgba(147,51,234,0.04)" : "rgba(0,0,0,0.03)",
                    }}
                    onClick={() => setNotifications(prev => prev.map(x => x.id === n.id ? { ...x, read: true } : x))}
                    onMouseEnter={e => { e.currentTarget.style.background = darkMode ? "rgba(147,51,234,0.06)" : "rgba(0,0,0,0.05)"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = n.read ? dropdownBg : darkMode ? "rgba(147,51,234,0.04)" : "rgba(0,0,0,0.03)"; }}
                  >
                    <div className="flex items-start gap-2.5">
                      {!n.read && <span className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ background: "#A855F7" }} />}
                      <div className={n.read ? "ml-4" : ""}>
                        <p className="text-xs" style={{ color: darkMode ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.7)", lineHeight: 1.4 }}>{n.text}</p>
                        <p className="text-[10px] mt-1" style={{ color: darkMode ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.3)" }}>{n.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Dark/Light Mode */}
        <button
          onClick={onToggleDarkMode}
          title={darkMode ? "Modo claro" : "Modo escuro"}
          className="p-2.5 rounded-[12px] transition-all duration-300 relative"
          style={{ border: btnBorder, background: btnBg }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(147,51,234,0.25)"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = darkMode ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.06)"; }}
        >
          {darkMode
            ? <Sun className="w-4 h-4" style={{ color: iconColor }} />
            : <Moon className="w-4 h-4" style={{ color: iconColor }} />
          }
        </button>

        {/* Settings */}
        <div className="relative" ref={settingsRef}>
          <button
            onClick={() => { setSettingsOpen(!settingsOpen); setNotifOpen(false); }}
            title="Configurações"
            className="p-2.5 rounded-[12px] transition-all duration-300 relative"
            style={{ border: btnBorder, background: settingsOpen ? "rgba(147,51,234,0.08)" : btnBg }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(147,51,234,0.25)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = darkMode ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.06)"; }}
          >
            <Settings className="w-4 h-4" style={{ color: iconColor }} />
          </button>
          {settingsOpen && (
            <div
              className="absolute right-0 top-full mt-2 rounded-[14px] z-[700] overflow-hidden"
              style={{ background: dropdownBg, border: dropdownBorder, boxShadow: "0 10px 40px rgba(0,0,0,0.7)", width: 280 }}
            >
              <div className="px-4 py-3" style={{ borderBottom: darkMode ? "1px solid rgba(255,255,255,0.04)" : "1px solid rgba(0,0,0,0.06)" }}>
                <span className="text-xs font-semibold" style={{ color: textColor }}>Configurações</span>
              </div>
              <div className="p-4 flex flex-col gap-4">
                <SettingToggle label="Notificações push" on={pushNotif} onChange={setPushNotif} darkMode={darkMode} />
                <SettingToggle label="Sons de alerta" on={soundAlerts} onChange={setSoundAlerts} darkMode={darkMode} />
                <SettingToggle label="Resumo diário por e-mail" on={dailyEmail} onChange={setDailyEmail} darkMode={darkMode} />
                <SettingToggle label="Modo compacto" on={compactMode} onChange={setCompactMode} darkMode={darkMode} />
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

const SettingToggle = ({ label, on, onChange, darkMode = true }: { label: string; on: boolean; onChange: (v: boolean) => void; darkMode?: boolean }) => {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs" style={{ color: darkMode ? "rgba(255,255,255,0.45)" : "rgba(0,0,0,0.6)" }}>{label}</span>
      <button
        onClick={() => onChange(!on)}
        className="w-9 h-5 rounded-full transition-all duration-300 relative"
        style={{
          background: on ? "rgba(147,51,234,0.4)" : darkMode ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.12)",
          border: on ? "1px solid rgba(147,51,234,0.5)" : `1px solid ${darkMode ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.15)"}`,
        }}
      >
        <span
          className="absolute top-0.5 w-3.5 h-3.5 rounded-full transition-all duration-300"
          style={{
            left: on ? 18 : 3,
            background: on ? "#A855F7" : darkMode ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.3)",
            boxShadow: on ? "0 0 6px rgba(147,51,234,0.5)" : "none",
          }}
        />
      </button>
    </div>
  );
};

export default NexaHeader;
