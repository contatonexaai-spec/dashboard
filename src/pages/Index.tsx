import { useState, useEffect } from "react";
import NexaSidebar from "@/components/NexaSidebar";
import NexaHeader from "@/components/NexaHeader";
import { AuroraBackground, Particles } from "@/components/FuturisticEffects";
import DashboardView from "@/views/DashboardView";
import LeadsView from "@/views/LeadsView";
import ConversasView from "@/views/ConversasView";
import AgenteView from "@/views/AgenteView";

const viewNames: Record<string, string> = {
  dashboard: "Dashboard",
  leads: "Leads",
  conversas: "Conversas",
  agente: "Comportamento do Agente",
};

const Index = () => {
  const [activeView, setActiveView] = useState("dashboard");
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("light-mode", !darkMode);
  }, [darkMode]);

  return (
    <div className="min-h-screen relative transition-colors duration-500" style={{ background: darkMode ? "var(--bg-body)" : "#f0f2f5" }}>
      {darkMode && (
        <>
          <AuroraBackground />
          <div className="cyber-grid" />
          <Particles />
          <div className="noise-texture" />
          <div className="scan-line" />
        </>
      )}

      <NexaSidebar activeView={activeView} onViewChange={setActiveView} darkMode={darkMode} />

      <div className="ml-[240px] relative z-10">
        <NexaHeader
          viewName={viewNames[activeView]}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode(!darkMode)}
        />
        <main className="p-7">
          {activeView === "dashboard" && <DashboardView />}
          {activeView === "leads" && <LeadsView />}
          {activeView === "conversas" && <ConversasView />}
          {activeView === "agente" && <AgenteView />}
        </main>
      </div>
    </div>
  );
};

export default Index;
