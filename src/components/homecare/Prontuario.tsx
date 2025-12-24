"use client";

import { useState } from "react";
import { FileText, Download, Calendar, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import jsPDF from "jspdf";

interface Evolucao {
  id: string;
  pacienteId: string;
  pacienteNome: string;
  data: string;
  conteudo: string;
}

export default function Prontuario() {
  const [pacienteSelecionado, setPacienteSelecionado] = useState("");
  const [conteudo, setConteudo] = useState("");
  const [evolucoes, setEvolucoes] = useState<Evolucao[]>([
    {
      id: "1",
      pacienteId: "1",
      pacienteNome: "Maria Silva",
      data: "2024-01-15",
      conteudo: "Paciente apresenta melhora significativa. Pressão arterial controlada (120/80). Mantém medicação prescrita.",
    },
  ]);

  const pacientes = [
    { id: "1", nome: "Maria Silva" },
    { id: "2", nome: "João Santos" },
    { id: "3", nome: "Ana Costa" },
  ];

  const handleSalvarEvolucao = () => {
    if (pacienteSelecionado && conteudo) {
      const paciente = pacientes.find(p => p.id === pacienteSelecionado);
      const novaEvolucao: Evolucao = {
        id: Date.now().toString(),
        pacienteId: pacienteSelecionado,
        pacienteNome: paciente?.nome || "",
        data: new Date().toISOString().split("T")[0],
        conteudo,
      };
      setEvolucoes([novaEvolucao, ...evolucoes]);
      setConteudo("");
      alert("Evolução salva com sucesso!");
    }
  };

  const gerarPDF = (evolucao: Evolucao) => {
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(20);
    doc.setTextColor(20, 184, 166); // Teal color
    doc.text("HomeCare Pro", 20, 20);
    
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text("Prontuário Médico", 20, 30);
    
    // Linha separadora
    doc.setDrawColor(200, 200, 200);
    doc.line(20, 35, 190, 35);
    
    // Dados do paciente
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("Paciente:", 20, 45);
    doc.setFont("helvetica", "normal");
    doc.text(evolucao.pacienteNome, 50, 45);
    
    doc.setFont("helvetica", "bold");
    doc.text("Data:", 20, 55);
    doc.setFont("helvetica", "normal");
    const dataFormatada = new Date(evolucao.data).toLocaleDateString("pt-BR");
    doc.text(dataFormatada, 50, 55);
    
    // Linha separadora
    doc.line(20, 60, 190, 60);
    
    // Evolução
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("Evolução:", 20, 70);
    
    doc.setFont("helvetica", "normal");
    const linhas = doc.splitTextToSize(evolucao.conteudo, 170);
    doc.text(linhas, 20, 80);
    
    // Espaço para assinatura
    const yAssinatura = 80 + (linhas.length * 7) + 30;
    doc.line(20, yAssinatura, 100, yAssinatura);
    doc.setFontSize(10);
    doc.text("Assinatura do Profissional", 20, yAssinatura + 5);
    
    // Footer
    doc.setFontSize(8);
    doc.setTextColor(128, 128, 128);
    doc.text("Documento gerado pelo HomeCare Pro", 20, 280);
    
    // Download
    doc.save(`prontuario_${evolucao.pacienteNome}_${evolucao.data}.pdf`);
  };

  const enviarPorWhatsApp = (evolucao: Evolucao) => {
    const paciente = pacientes.find(p => p.id === evolucao.pacienteId);
    const mensagem = encodeURIComponent(
      `Olá ${evolucao.pacienteNome}, segue sua evolução médica do dia ${new Date(evolucao.data).toLocaleDateString("pt-BR")}. Vou enviar o PDF em seguida.`
    );
    // Simulação de telefone - em produção viria do cadastro
    window.open(`https://wa.me/5511987654321?text=${mensagem}`, "_blank");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">Prontuário</h2>
        <p className="text-gray-600 mt-1">Registre evoluções e gere documentos</p>
      </div>

      {/* Formulário Nova Evolução */}
      <Card className="p-6 bg-white border border-gray-200 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Nova Evolução</h3>
        
        <div className="space-y-4">
          <div>
            <Label htmlFor="paciente">Selecione o Paciente</Label>
            <Select value={pacienteSelecionado} onValueChange={setPacienteSelecionado}>
              <SelectTrigger>
                <SelectValue placeholder="Escolha um paciente" />
              </SelectTrigger>
              <SelectContent>
                {pacientes.map((p) => (
                  <SelectItem key={p.id} value={p.id}>
                    {p.nome}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="evolucao">Evolução / Prescrição</Label>
            <textarea
              id="evolucao"
              value={conteudo}
              onChange={(e) => setConteudo(e.target.value)}
              placeholder="Digite aqui a evolução do paciente, diagnóstico, prescrição médica..."
              className="w-full min-h-[200px] px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <Button
            onClick={handleSalvarEvolucao}
            disabled={!pacienteSelecionado || !conteudo}
            className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white shadow-md"
          >
            <FileText className="w-5 h-5 mr-2" />
            Salvar Evolução
          </Button>
        </div>
      </Card>

      {/* Histórico de Evoluções */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">Histórico de Evoluções</h3>
        
        {evolucoes.map((evolucao) => (
          <Card key={evolucao.id} className="p-4 bg-white border border-gray-200 shadow-sm">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                  <User className="w-5 h-5 text-teal-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{evolucao.pacienteNome}</h4>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="w-4 h-4" />
                    {new Date(evolucao.data).toLocaleDateString("pt-BR")}
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-4 p-3 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-700 whitespace-pre-wrap">{evolucao.conteudo}</p>
            </div>

            <div className="flex gap-2">
              <Button
                onClick={() => gerarPDF(evolucao)}
                variant="outline"
                className="flex-1 border-teal-300 text-teal-700 hover:bg-teal-50"
              >
                <Download className="w-4 h-4 mr-2" />
                Gerar PDF
              </Button>
              <Button
                onClick={() => enviarPorWhatsApp(evolucao)}
                variant="outline"
                className="flex-1 border-green-300 text-green-700 hover:bg-green-50"
              >
                <FileText className="w-4 h-4 mr-2" />
                Enviar WhatsApp
              </Button>
            </div>
          </Card>
        ))}

        {evolucoes.length === 0 && (
          <Card className="p-8 text-center bg-white border border-gray-200">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600">Nenhuma evolução registrada ainda</p>
          </Card>
        )}
      </div>
    </div>
  );
}
