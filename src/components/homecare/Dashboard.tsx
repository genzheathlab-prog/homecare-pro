"use client";

import { useState } from "react";
import { MapPin, Clock, Navigation, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface Paciente {
  id: string;
  nome: string;
  endereco: string;
  telefone: string;
  horario: string;
  distancia?: number;
  tempoEstimado?: number;
}

export default function Dashboard() {
  const [pacientes] = useState<Paciente[]>([
    {
      id: "1",
      nome: "Maria Silva",
      endereco: "Rua das Flores, 123 - Centro",
      telefone: "11987654321",
      horario: "09:00",
      distancia: 2.5,
      tempoEstimado: 8,
    },
    {
      id: "2",
      nome: "João Santos",
      endereco: "Av. Principal, 456 - Jardim",
      telefone: "11976543210",
      horario: "10:30",
      distancia: 5.2,
      tempoEstimado: 15,
    },
    {
      id: "3",
      nome: "Ana Costa",
      endereco: "Rua do Comércio, 789 - Vila Nova",
      telefone: "11965432109",
      horario: "14:00",
      distancia: 3.8,
      tempoEstimado: 12,
    },
  ]);

  const totalKm = pacientes.reduce((acc, p) => acc + (p.distancia || 0), 0);
  const totalTempo = pacientes.reduce((acc, p) => acc + (p.tempoEstimado || 0), 0);

  const abrirWhatsApp = (telefone: string, nome: string) => {
    const mensagem = encodeURIComponent(
      `Olá ${nome}, confirmo sua consulta para hoje. Chegarei em breve!`
    );
    window.open(`https://wa.me/55${telefone}?text=${mensagem}`, "_blank");
  };

  const abrirRotaCompleta = () => {
    const destinos = pacientes.map(p => encodeURIComponent(p.endereco)).join("/");
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${destinos}`, "_blank");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">Dashboard</h2>
        <p className="text-gray-600 mt-1">Roteiro de atendimentos do dia</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-4 bg-white border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
              <MapPin className="w-6 h-6 text-teal-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Distância Total</p>
              <p className="text-2xl font-bold text-gray-900">{totalKm.toFixed(1)} km</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-white border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Tempo Estimado</p>
              <p className="text-2xl font-bold text-gray-900">{totalTempo} min</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-white border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Navigation className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Pacientes Hoje</p>
              <p className="text-2xl font-bold text-gray-900">{pacientes.length}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Botão Rota Completa */}
      <Button
        onClick={abrirRotaCompleta}
        className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white shadow-md"
      >
        <Navigation className="w-5 h-5 mr-2" />
        Abrir Rota Completa no Google Maps
      </Button>

      {/* Lista de Pacientes */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">Atendimentos do Dia</h3>
        
        {pacientes.map((paciente, index) => (
          <Card key={paciente.id} className="p-4 bg-white border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full flex items-center justify-center text-white font-bold">
                  {index + 1}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{paciente.nome}</h4>
                  <p className="text-sm text-gray-600">{paciente.horario}</p>
                </div>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-start gap-2 text-sm text-gray-700">
                <MapPin className="w-4 h-4 mt-0.5 text-gray-500 flex-shrink-0" />
                <span>{paciente.endereco}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <Phone className="w-4 h-4 text-gray-500" />
                <span>{paciente.telefone}</span>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <span className="text-teal-600 font-medium">
                  {paciente.distancia} km
                </span>
                <span className="text-gray-600">
                  ~{paciente.tempoEstimado} min
                </span>
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                onClick={() => {
                  const endereco = encodeURIComponent(paciente.endereco);
                  window.open(`https://www.google.com/maps/dir/?api=1&destination=${endereco}`, "_blank");
                }}
                variant="outline"
                className="flex-1 border-teal-300 text-teal-700 hover:bg-teal-50"
              >
                <Navigation className="w-4 h-4 mr-2" />
                Navegar
              </Button>
              <Button
                onClick={() => abrirWhatsApp(paciente.telefone, paciente.nome)}
                variant="outline"
                className="flex-1 border-green-300 text-green-700 hover:bg-green-50"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                WhatsApp
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
