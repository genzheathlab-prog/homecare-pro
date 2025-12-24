"use client";

import { useState } from "react";
import { Plus, Search, Phone, MapPin, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

interface Paciente {
  id: string;
  nome: string;
  cpf: string;
  telefone: string;
  endereco: string;
  dataNascimento: string;
  observacoes?: string;
}

export default function Pacientes() {
  const [pacientes, setPacientes] = useState<Paciente[]>([
    {
      id: "1",
      nome: "Maria Silva",
      cpf: "123.456.789-00",
      telefone: "(11) 98765-4321",
      endereco: "Rua das Flores, 123 - Centro",
      dataNascimento: "1980-05-15",
      observacoes: "Hipertensa, medicação controlada",
    },
    {
      id: "2",
      nome: "João Santos",
      cpf: "987.654.321-00",
      telefone: "(11) 97654-3210",
      endereco: "Av. Principal, 456 - Jardim",
      dataNascimento: "1975-08-22",
    },
  ]);

  const [busca, setBusca] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formData, setFormData] = useState<Partial<Paciente>>({});

  const pacientesFiltrados = pacientes.filter(p =>
    p.nome.toLowerCase().includes(busca.toLowerCase()) ||
    p.cpf.includes(busca) ||
    p.telefone.includes(busca)
  );

  const formatarCPF = (cpf: string) => {
    const numeros = cpf.replace(/\D/g, "");
    return numeros.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
  };

  const formatarTelefone = (tel: string) => {
    const numeros = tel.replace(/\D/g, "");
    return numeros.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
  };

  const handleSalvar = () => {
    if (formData.nome && formData.cpf && formData.telefone && formData.endereco) {
      const novoPaciente: Paciente = {
        id: Date.now().toString(),
        nome: formData.nome,
        cpf: formatarCPF(formData.cpf),
        telefone: formatarTelefone(formData.telefone),
        endereco: formData.endereco,
        dataNascimento: formData.dataNascimento || "",
        observacoes: formData.observacoes,
      };
      setPacientes([...pacientes, novoPaciente]);
      setFormData({});
      setDialogOpen(false);
    }
  };

  const handleExcluir = (id: string) => {
    if (confirm("Deseja realmente excluir este paciente?")) {
      setPacientes(pacientes.filter(p => p.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">Pacientes</h2>
          <p className="text-gray-600 mt-1">Gerencie seus pacientes</p>
        </div>
        
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white shadow-md">
              <Plus className="w-5 h-5 mr-2" />
              Novo Paciente
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Cadastrar Novo Paciente</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div>
                <Label htmlFor="nome">Nome Completo *</Label>
                <Input
                  id="nome"
                  value={formData.nome || ""}
                  onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                  placeholder="Digite o nome completo"
                />
              </div>
              <div>
                <Label htmlFor="cpf">CPF *</Label>
                <Input
                  id="cpf"
                  value={formData.cpf || ""}
                  onChange={(e) => setFormData({ ...formData, cpf: e.target.value })}
                  placeholder="000.000.000-00"
                  maxLength={14}
                />
              </div>
              <div>
                <Label htmlFor="telefone">Telefone/WhatsApp *</Label>
                <Input
                  id="telefone"
                  value={formData.telefone || ""}
                  onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                  placeholder="(00) 00000-0000"
                  maxLength={15}
                />
              </div>
              <div>
                <Label htmlFor="dataNascimento">Data de Nascimento</Label>
                <Input
                  id="dataNascimento"
                  type="date"
                  value={formData.dataNascimento || ""}
                  onChange={(e) => setFormData({ ...formData, dataNascimento: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="endereco">Endereço Completo *</Label>
                <Input
                  id="endereco"
                  value={formData.endereco || ""}
                  onChange={(e) => setFormData({ ...formData, endereco: e.target.value })}
                  placeholder="Rua, número, bairro, cidade"
                />
              </div>
              <div>
                <Label htmlFor="observacoes">Observações</Label>
                <textarea
                  id="observacoes"
                  value={formData.observacoes || ""}
                  onChange={(e) => setFormData({ ...formData, observacoes: e.target.value })}
                  placeholder="Informações médicas relevantes"
                  className="w-full min-h-[100px] px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
              <Button
                onClick={handleSalvar}
                className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white"
              >
                Salvar Paciente
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Busca */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <Input
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Buscar por nome, CPF ou telefone..."
          className="pl-10"
        />
      </div>

      {/* Lista de Pacientes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {pacientesFiltrados.map((paciente) => (
          <Card key={paciente.id} className="p-4 bg-white border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-semibold text-lg text-gray-900">{paciente.nome}</h3>
                <p className="text-sm text-gray-600">CPF: {paciente.cpf}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" className="text-teal-600 hover:text-teal-700 hover:bg-teal-50">
                  <Edit className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleExcluir(paciente.id)}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <Phone className="w-4 h-4 text-gray-500" />
                <span>{paciente.telefone}</span>
              </div>
              <div className="flex items-start gap-2 text-sm text-gray-700">
                <MapPin className="w-4 h-4 mt-0.5 text-gray-500 flex-shrink-0" />
                <span>{paciente.endereco}</span>
              </div>
              {paciente.observacoes && (
                <div className="mt-3 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                  <p className="text-sm text-amber-900">{paciente.observacoes}</p>
                </div>
              )}
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200">
              <Button
                onClick={() => {
                  const tel = paciente.telefone.replace(/\D/g, "");
                  window.open(`https://wa.me/55${tel}`, "_blank");
                }}
                variant="outline"
                className="w-full border-green-300 text-green-700 hover:bg-green-50"
              >
                <Phone className="w-4 h-4 mr-2" />
                Contatar via WhatsApp
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {pacientesFiltrados.length === 0 && (
        <Card className="p-8 text-center bg-white border border-gray-200">
          <p className="text-gray-600">Nenhum paciente encontrado</p>
        </Card>
      )}
    </div>
  );
}
