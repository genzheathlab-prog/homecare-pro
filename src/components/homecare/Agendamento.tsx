"use client";

import { useState } from "react";
import { Calendar, Clock, Link as LinkIcon, UserPlus, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface PacienteInativo {
  id: string;
  nome: string;
  telefone: string;
  ultimaVisita: string;
  diasInativos: number;
}

export default function Agendamento() {
  const [linkPersonalizado, setLinkPersonalizado] = useState("dr-joao-silva");
  const [pacientesInativos] = useState<PacienteInativo[]>([
    {
      id: "1",
      nome: "Carlos Oliveira",
      telefone: "11965432109",
      ultimaVisita: "2023-11-15",
      diasInativos: 62,
    },
    {
      id: "2",
      nome: "Fernanda Lima",
      telefone: "11954321098",
      ultimaVisita: "2023-12-01",
      diasInativos: 46,
    },
  ]);

  const linkCompleto = `https://homecarepro.app/${linkPersonalizado}`;

  const copiarLink = () => {
    navigator.clipboard.writeText(linkCompleto);
    alert("Link copiado para a área de transferência!");
  };

  const enviarMensagemRetorno = (paciente: PacienteInativo) => {
    const mensagem = encodeURIComponent(
      `Olá ${paciente.nome}! 👋\n\n` +
      `Faz um tempo que não nos vemos e gostaria de saber como você está.\n\n` +
      `Estou disponível para agendar uma nova consulta. ` +
      `Você pode escolher o melhor horário através do meu link de agendamento:\n\n` +
      `${linkCompleto}\n\n` +
      `Aguardo seu retorno! 😊`
    );
    window.open(`https://wa.me/55${paciente.telefone}?text=${mensagem}`, "_blank");
  };

  const compartilharLink = () => {
    const mensagem = encodeURIComponent(
      `Olá! Agende sua consulta de forma prática através do meu link:\n\n${linkCompleto}`
    );
    window.open(`https://wa.me/?text=${mensagem}`, "_blank");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">Agendamento</h2>
        <p className="text-gray-600 mt-1">Link público e recuperação de pacientes</p>
      </div>

      {/* Link de Agendamento */}
      <Card className="p-6 bg-white border border-gray-200 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
            <LinkIcon className="w-5 h-5 text-teal-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Seu Link de Agendamento</h3>
        </div>

        <div className="space-y-4">
          <div>
            <Label htmlFor="linkPersonalizado">Link Personalizado</Label>
            <div className="flex gap-2">
              <div className="flex-1 flex items-center border border-gray-300 rounded-lg px-3 bg-gray-50">
                <span className="text-gray-500 text-sm">homecarepro.app/</span>
                <Input
                  id="linkPersonalizado"
                  value={linkPersonalizado}
                  onChange={(e) => setLinkPersonalizado(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""))}
                  className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 px-0"
                  placeholder="seu-nome"
                />
              </div>
            </div>
          </div>

          <div className="p-4 bg-teal-50 border border-teal-200 rounded-lg">
            <p className="text-sm font-medium text-teal-900 mb-2">Seu link público:</p>
            <p className="text-teal-700 font-mono text-sm break-all">{linkCompleto}</p>
          </div>

          <div className="flex gap-2">
            <Button
              onClick={copiarLink}
              variant="outline"
              className="flex-1 border-teal-300 text-teal-700 hover:bg-teal-50"
            >
              <LinkIcon className="w-4 h-4 mr-2" />
              Copiar Link
            </Button>
            <Button
              onClick={compartilharLink}
              className="flex-1 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Compartilhar
            </Button>
          </div>
        </div>
      </Card>

      {/* Horários Disponíveis (Preview) */}
      <Card className="p-6 bg-white border border-gray-200 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <Calendar className="w-5 h-5 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Horários Disponíveis</h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"].map((horario) => (
            <button
              key={horario}
              className="p-3 border-2 border-gray-200 rounded-lg hover:border-teal-500 hover:bg-teal-50 transition-all text-center"
            >
              <Clock className="w-5 h-5 mx-auto mb-1 text-gray-600" />
              <span className="text-sm font-medium text-gray-900">{horario}</span>
            </button>
          ))}
        </div>

        <p className="text-xs text-gray-500 mt-4 text-center">
          Os pacientes verão esta tela ao acessar seu link
        </p>
      </Card>

      {/* CRM de Recuperação */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
            <AlertCircle className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Pacientes Inativos</h3>
            <p className="text-sm text-gray-600">Sem visitas há mais de 30 dias</p>
          </div>
        </div>

        {pacientesInativos.map((paciente) => (
          <Card key={paciente.id} className="p-4 bg-white border border-amber-200 shadow-sm">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="font-semibold text-gray-900">{paciente.nome}</h4>
                <p className="text-sm text-gray-600">
                  Última visita: {new Date(paciente.ultimaVisita).toLocaleDateString("pt-BR")}
                </p>
                <span className="inline-block mt-1 px-2 py-1 bg-amber-100 text-amber-700 text-xs font-medium rounded-full">
                  {paciente.diasInativos} dias inativo
                </span>
              </div>
            </div>

            <Button
              onClick={() => enviarMensagemRetorno(paciente)}
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Enviar Mensagem de Retorno
            </Button>
          </Card>
        ))}

        {pacientesInativos.length === 0 && (
          <Card className="p-8 text-center bg-white border border-gray-200">
            <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600">Nenhum paciente inativo no momento</p>
          </Card>
        )}
      </div>
    </div>
  );
}
