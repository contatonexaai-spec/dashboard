import { LayoutDashboard, Users, MessageSquare, Bot, LogOut } from "lucide-react";
import nexaLogo from "@/assets/nexa-logo.png";

interface NexaSidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
  darkMode?: boolean;
}

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "leads", label: "Leads", icon: Users },
  { id: "conversas", label: "Conversas", icon: MessageSquare },
  { id: "agente", label: "Comportamento do Agente", icon: Bot },
];

const NexaSidebar = ({ activeView, onViewChange, darkMode = true }: NexaSidebarProps) => {
  const bg = darkMode ? "rgba(5,5,8,0.9)" : "rgba(255,255,255,0.95)";
  const borderRight = darkMode ? "1px solid rgba(147,51,234,0.06)" : "1px solid rgba(0,0,0,0.06)";
  const textInactive = darkMode ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.4)";
  const textHover = darkMode ? "rgba(255,255,255,0.6)" : "rgba(0,0,0,0.7)";
  const hoverBg = darkMode ? "rgba(147,51,234,0.04)" : "rgba(147,51,234,0.06)";
  const menuLabelColor = darkMode ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.2)";
  const revenueSubColor = darkMode ? "rgba(255,255,255,0.25)" : "rgba(0,0,0,0.4)";

  return (
    <aside
      className="fixed left-0 top-0 bottom-0 w-[240px] z-50 flex flex-col transition-colors duration-300"
      style={{
        background: bg,
        backdropFilter: "blur(30px) saturate(1.5)",
        borderRight,
      }}
    >
      {/* Sidebar glow accent */}
      <div
        className="absolute top-0 right-0 w-px h-full"
        style={{
          background: "linear-gradient(180deg, transparent, rgba(147,51,234,0.15), rgba(107,33,168,0.1), transparent)",
        }}
      />

      {/* Logo */}
      <div className="px-6 pt-7 pb-5">
        <div className="flex items-center gap-3.5">
          <div className="w-[38px] h-[38px] rounded-[12px] overflow-hidden flex items-center justify-center relative animate-float"
            style={{
              boxShadow: "0 0 30px rgba(147,51,234,0.4), 0 0 60px rgba(147,51,234,0.15)",
            }}
          >
            <img src={nexaLogo} alt="Nexa AI" className="w-full h-full object-cover" />
          </div>
          <div>
            <span className={`font-heading text-[20px] ${darkMode ? "text-white" : "text-gray-900"}`}>NEXA</span>
            <span className="font-heading text-[20px] text-gradient"> AI</span>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="mx-6 h-px relative">
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, transparent, rgba(147,51,234,0.12), rgba(107,33,168,0.08), transparent)" }} />
      </div>

      {/* Menu */}
      <div className="px-4 mt-6 flex-1">
        <p
          className="px-3 mb-3"
          style={{
            fontSize: "9px",
            textTransform: "uppercase",
            letterSpacing: "0.18em",
            color: menuLabelColor,
            fontWeight: 600,
          }}
        >
          Menu
        </p>
        <nav className="flex flex-col gap-1.5">
          {menuItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className="group relative flex items-center gap-3 px-3.5 py-3 rounded-[14px] text-left transition-all duration-400"
                style={{
                  fontSize: "13.5px",
                  background: isActive
                    ? "linear-gradient(135deg, rgba(147,51,234,0.12), rgba(107,33,168,0.04))"
                    : "transparent",
                  border: isActive ? "1px solid rgba(147,51,234,0.15)" : "1px solid transparent",
                  color: isActive ? (darkMode ? "white" : "#1a1a2e") : textInactive,
                  boxShadow: isActive ? "0 0 20px rgba(147,51,234,0.08), inset 0 1px 0 rgba(255,255,255,0.03)" : "none",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.background = hoverBg;
                    e.currentTarget.style.color = textHover;
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color = textInactive;
                  }
                }}
              >
                {isActive && (
                  <span
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 rounded-r-full"
                    style={{
                      background: "linear-gradient(180deg, #A855F7, #7C3AED)",
                      boxShadow: "0 0 8px rgba(147,51,234,0.5)",
                    }}
                  />
                )}
                <item.icon
                  className="w-[18px] h-[18px] transition-all duration-300"
                  style={{
                    color: isActive ? "#A855F7" : "inherit",
                    filter: isActive ? "drop-shadow(0 0 6px rgba(147,51,234,0.5))" : "none",
                  }}
                />
                <span className="font-medium">{item.label}</span>
                {isActive && (
                  <span
                    className="ml-auto w-[6px] h-[6px] rounded-full pulse-dot"
                    style={{ background: "#22c55e", color: "#22c55e" }}
                  />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer user card */}
      <div className="px-4 pb-6">
        <div
          className="relative rounded-[18px] overflow-hidden"
          style={{
            background: darkMode
              ? "linear-gradient(135deg, rgba(147,51,234,0.05), rgba(107,33,168,0.02))"
              : "linear-gradient(135deg, rgba(147,51,234,0.06), rgba(107,33,168,0.03))",
            border: "1px solid rgba(147,51,234,0.1)",
          }}
        >
          <div className="px-4 pt-3 pb-2">
            <p
              style={{
                fontSize: "9px",
                textTransform: "uppercase",
                letterSpacing: "0.2em",
                color: menuLabelColor,
                fontWeight: 600,
              }}
            >
              Sistema
            </p>
            <p style={{ fontSize: 11, color: revenueSubColor, marginTop: 2 }}>Operacional</p>
          </div>

          <div className="mx-4 h-px" style={{ background: "rgba(147,51,234,0.08)" }} />

          <div className="flex items-center gap-2.5 px-4 py-3">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center font-heading text-[13px]"
              style={{
                background: "linear-gradient(135deg, #A855F7, #7C3AED)",
                color: "white",
                fontWeight: 700,
                boxShadow: "0 0 12px rgba(147,51,234,0.3)",
              }}
            >
              M
            </div>
            <div className="flex-1 min-w-0">
              <p
                className="truncate"
                style={{
                  fontSize: 12.5,
                  fontWeight: 600,
                  color: darkMode ? "rgba(255,255,255,0.85)" : "rgba(0,0,0,0.85)",
                }}
              >
                Mariela
              </p>
              <p
                className="truncate"
                style={{ fontSize: 10.5, color: revenueSubColor }}
              >
                mariela@nexa.ai
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              // Logout placeholder — integre com sua autenticação aqui
              console.log("Logout");
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 transition-all duration-300"
            style={{
              borderTop: "1px solid rgba(147,51,234,0.08)",
              fontSize: 12,
              fontWeight: 500,
              color: "rgba(239,68,68,0.75)",
              background: "transparent",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(239,68,68,0.06)";
              e.currentTarget.style.color = "rgba(239,68,68,1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "rgba(239,68,68,0.75)";
            }}
          >
            <LogOut className="w-3.5 h-3.5" />
            Sair
          </button>
        </div>
      </div>
    </aside>
  );
};

export default NexaSidebar;
