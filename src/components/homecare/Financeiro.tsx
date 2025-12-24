"use client";

import { useState } from "react";
import { DollarSign, Send, CheckCircle, Clock, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface Cobranca {
  id: string;
  pacienteNome: string;
  pacienteTelefone: string;
  valor: number;
  data: string;
  status: "pendente" | "pago";
}

export default function Financeiro() {
  const [chavePix, setChavePix] = useState("seuemail@exemplo.com");
  const [valorPadrao, setValorPadrao] = useState("150.00");
  
  const [cobrancas, setCobrancas] = useState<Cobranca[]>([
    {
      id: "1",
      pacienteNome: "Maria Silva",
      pacienteTelefone: "11987654321",
      valor: 150,
      data: "2024-01-15",
      status: "pago",
    },
    {
      id: "2",
      pacienteNome: "João Santos",
      pacienteTelefone: "11976543210",
      valor: 150,
      data: "2024-01-15",
      status: "pendente",
    },
  ]);

  const totalRecebido = cobrancas
    .filter(c => c.status === "pago")
    .reduce((acc, c) => acc + c.valor, 0);

  const totalPendente = cobrancas
    .filter(c => c.status === "pendente")
    .reduce((acc, c) => acc + c.valor, 0);

  const enviarCobranca = (cobranca: Cobranca) => {
    const mensagem = encodeURIComponent(
      `Olá ${cobranca.pacienteNome}, segue os dados para pagamento da consulta de hoje.\n\n` +
      `💰 Valor: R$ ${cobranca.valor.toFixed(2)}\n` +
      `🔑 Chave PIX: ${chavePix}\n\n` +
      `Por favor, envie o comprovante após o pagamento. Obrigado!`
    );
    window.open(`https://wa.me/55${cobranca.pacienteTelefone}?text=${mensagem}`, "_blank");
  };

  const confirmarPagamento = (id: string) => {
    setCobrancas(cobrancas.map(c => 
      c.id === id ? { ...c, status: "pago" as const } : c
    ));
  };

  const handleSalvarConfig = () => {
    alert("Configurações salvas com sucesso!");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">Financeiro</h2>
        <p className="text-gray-600 mt-1">Gerencie cobranças e pagamentos</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-4 bg-white border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Recebido</p>
              <p className="text-2xl font-bold text-gray-900">
                R$ {totalRecebido.toFixed(2)}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-white border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Pendente</p>
              <p className="text-2xl font-bold text-gray-900">
                R$ {totalPendente.toFixed(2)}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-white border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-teal-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total</p>
              <p className="text-2xl font-bold text-gray-900">
                R$ {(totalRecebido + totalPendente).toFixed(2)}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Configurações */}
      <Card className="p-6 bg-white border border-gray-200 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Configurações de Pagamento</h3>
        
        <div className="space-y-4">
          <div>
            <Label htmlFor="chavePix">Chave PIX</Label>
            <Input
              id="chavePix"
              value={chavePix}
              onChange={(e) => setChavePix(e.target.value)}
              placeholder="Digite sua chave PIX (CPF, e-mail, telefone ou chave aleatória)"
            />
          </div>

          <div>
            <Label htmlFor="valorPadrao">Valor Padrão da Consulta (R$)</Label>
            <Input
              id="valorPadrao"
              type="number"
              step="0.01"
              value={valorPadrao}
              onChange={(e) => setValorPadrao(e.target.value)}
              placeholder="150.00"
            />
          </div>

          <Button
            onClick={handleSalvarConfig}
            className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white shadow-md"
          >
            <DollarSign className="w-5 h-5 mr-2" />
            Salvar Configurações
          </Button>
        </div>
      </Card>

      {/* Lista de Cobranças */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">Cobranças Recentes</h3>
        
        {cobrancas.map((cobranca) => (
          <Card key={cobranca.id} className="p-4 bg-white border border-gray-200 shadow-sm">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="font-semibold text-gray-900">{cobranca.pacienteNome}</h4>
                <p className="text-sm text-gray-600">
                  {new Date(cobranca.data).toLocaleDateString("pt-BR")}
                </p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-gray-900">
                  R$ {cobranca.valor.toFixed(2)}
                </p>
                <span
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                    cobranca.status === "pago"
                      ? "bg-green-100 text-green-700"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {cobranca.status === "pago" ? (
                    <>
                      <CheckCircle className="w-3 h-3" />
                      Pago
                    </>
                  ) : (
                    <>
                      <Clock className="w-3 h-3" />
                      Pendente
                    </>
                  )}
                </span>
              </div>
            </div>

            {cobranca.status === "pendente" && (
              <div className="flex gap-2">
                <Button
                  onClick={() => enviarCobranca(cobranca)}
                  variant="outline"
                  className="flex-1 border-green-300 text-green-700 hover:bg-green-50"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Enviar Cobrança
                </Button>
                <Button
                  onClick={() => confirmarPagamento(cobranca.id)}
                  variant="outline"
                  className="flex-1 border-teal-300 text-teal-700 hover:bg-teal-50"
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Confirmar Pagamento
                </Button>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
