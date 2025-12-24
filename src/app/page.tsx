"use client";

import { useState } from "react";
import { 
  MapPin, 
  Users, 
  FileText, 
  DollarSign, 
  Calendar,
  Menu,
  X,
  Home,
  Settings
} from "lucide-react";
import Dashboard from "@/components/homecare/Dashboard";
import Pacientes from "@/components/homecare/Pacientes";
import Prontuario from "@/components/homecare/Prontuario";
import Financeiro from "@/components/homecare/Financeiro";
import Agendamento from "@/components/homecare/Agendamento";
import Configuracoes from "@/components/homecare/Configuracoes";

type TabType = "dashboard" | "pacientes" | "prontuario" | "financeiro" | "agendamento" | "configuracoes";

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabType>("dashboard");
  const [menuOpen, setMenuOpen] = useState(false);

  const tabs = [
    { id: "dashboard" as TabType, label: "Dashboard", icon: Home },
    { id: "pacientes" as TabType, label: "Pacientes", icon: Users },
    { id: "prontuario" as TabType, label: "Prontuário", icon: FileText },
    { id: "financeiro" as TabType, label: "Financeiro", icon: DollarSign },
    { id: "agendamento" as TabType, label: "Agendamento", icon: Calendar },
    { id: "configuracoes" as TabType, label: "Configurações", icon: Settings },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard />;
      case "pacientes":
        return <Pacientes />;
      case "prontuario":
        return <Prontuario />;
      case "financeiro":
        return <Financeiro />;
      case "agendamento":
        return <Agendamento />;
      case "configuracoes":
        return <Configuracoes />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header Mobile */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg flex items-center justify-center">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-lg font-bold text-gray-900">HomeCare Pro</h1>
          </div>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <nav className="lg:hidden border-t border-gray-200 bg-white">
            <div className="px-2 py-2 space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      activeTab === tab.id
                        ? "bg-gradient-to-r from-teal-500 to-teal-600 text-white shadow-md"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      <div className="flex">
        {/* Sidebar Desktop */}
        <aside className="hidden lg:block w-64 bg-white border-r border-gray-200 min-h-screen sticky top-0">
          <div className="p-6">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">HomeCare Pro</h1>
                <p className="text-xs text-gray-500">Gestão Domiciliar</p>
              </div>
            </div>

            <nav className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      activeTab === tab.id
                        ? "bg-gradient-to-r from-teal-500 to-teal-600 text-white shadow-md"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 lg:p-8">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
