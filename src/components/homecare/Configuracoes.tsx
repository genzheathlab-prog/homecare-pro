"use client";

import { useState } from "react";
import { Settings, User, Bell, Shield, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export default function Configuracoes() {
  const [nomeProfissional, setNomeProfissional] = useState("Dr. João Silva");
  const [especialidade, setEspecialidade] = useState("Fisioterapia");
  const [telefone, setTelefone] = useState("(11) 98765-4321");
  const [notificacoes, setNotificacoes] = useState(true);
  const [lembreteAutomatico, setLembreteAutomatico] = useState(true);

  const handleSalvar = () => {
    alert("Configurações salvas com sucesso!");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">Configurações</h2>
        <p className="text-gray-600 mt-1">Personalize seu perfil e preferências</p>
      </div>

      {/* Perfil Profissional */}
      <Card className="p-6 bg-white border border-gray-200 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
            <User className="w-5 h-5 text-teal-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Perfil Profissional</h3>
        </div>

        <div className="space-y-4">
          <div>
            <Label htmlFor="nome">Nome Completo</Label>
            <Input
              id="nome"
              value={nomeProfissional}
              onChange={(e) => setNomeProfissional(e.target.value)}
              placeholder="Digite seu nome completo"
            />
          </div>

          <div>
            <Label htmlFor="especialidade">Especialidade</Label>
            <Input
              id="especialidade"
              value={especialidade}
              onChange={(e) => setEspecialidade(e.target.value)}
              placeholder="Ex: Fisioterapia, Enfermagem, etc."
            />
          </div>

          <div>
            <Label htmlFor="telefone">Telefone de Contato</Label>
            <Input
              id="telefone"
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
              placeholder="(00) 00000-0000"
            />
          </div>
        </div>
      </Card>

      {/* Notificações */}
      <Card className="p-6 bg-white border border-gray-200 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <Bell className="w-5 h-5 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Notificações</h3>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Notificações Push</p>
              <p className="text-sm text-gray-600">Receba alertas sobre agendamentos</p>
            </div>
            <Switch checked={notificacoes} onCheckedChange={setNotificacoes} />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Lembrete Automático</p>
              <p className="text-sm text-gray-600">Enviar lembrete aos pacientes 1 dia antes</p>
            </div>
            <Switch checked={lembreteAutomatico} onCheckedChange={setLembreteAutomatico} />
          </div>
        </div>
      </Card>

      {/* Segurança */}
      <Card className="p-6 bg-white border border-gray-200 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
            <Shield className="w-5 h-5 text-purple-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Segurança</h3>
        </div>

        <div className="space-y-3">
          <Button variant="outline" className="w-full justify-start">
            Alterar Senha
          </Button>
          <Button variant="outline" className="w-full justify-start">
            Autenticação em Dois Fatores
          </Button>
          <Button variant="outline" className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50">
            Exportar Dados (LGPD)
          </Button>
        </div>
      </Card>

      {/* Ajuda */}
      <Card className="p-6 bg-white border border-gray-200 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
            <HelpCircle className="w-5 h-5 text-amber-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Ajuda e Suporte</h3>
        </div>

        <div className="space-y-3">
          <Button variant="outline" className="w-full justify-start">
            Central de Ajuda
          </Button>
          <Button variant="outline" className="w-full justify-start">
            Tutoriais em Vídeo
          </Button>
          <Button variant="outline" className="w-full justify-start">
            Falar com Suporte
          </Button>
        </div>
      </Card>

      {/* Botão Salvar */}
      <Button
        onClick={handleSalvar}
        className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white shadow-md"
      >
        <Settings className="w-5 h-5 mr-2" />
        Salvar Todas as Configurações
      </Button>

      {/* Versão */}
      <div className="text-center text-sm text-gray-500">
        <p>HomeCare Pro v1.0.0</p>
        <p className="mt-1">Desenvolvido com ❤️ para profissionais de saúde</p>
      </div>
    </div>
  );
}
