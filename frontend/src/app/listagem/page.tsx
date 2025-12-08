"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FileText,
  Loader2,
  RefreshCcw,
  Plus,
  Zap,
  Search,
  X,
  ArrowLeft,
} from "lucide-react";
import { toast } from "sonner";

import { api } from "@/lib/api";
import { type Lead } from "@/types/lead";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface FilterParams {
  nome?: string;
  email?: string;
  codigoDaUnidadeConsumidora?: string;
}

export default function ListagemPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  const [filters, setFilters] = useState<FilterParams>({
    nome: "",
    email: "",
    codigoDaUnidadeConsumidora: "",
  });

  async function fetchLeads() {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.nome) params.append("nome", filters.nome);
      if (filters.email) params.append("email", filters.email);
      if (filters.codigoDaUnidadeConsumidora) {
        params.append(
          "codigoDaUnidadeConsumidora",
          filters.codigoDaUnidadeConsumidora
        );
      }

      const queryString = params.toString();
      const url = queryString ? `/leads?${queryString}` : "/leads";

      const response = await api.get<Lead[]>(url);
      setLeads(response.data);
      if (queryString && response.data.length === 0) {
        toast.info("Nenhum resultado encontrado com os filtros aplicados.");
      }
    } catch (error) {
      toast.error("Não foi possível carregar as simulações.");
    } finally {
      setLoading(false);
    }
  }

  function handleFilterChange(field: keyof FilterParams, value: string) {
    setFilters((prev) => ({ ...prev, [field]: value }));
  }

  function clearFilters() {
    setFilters({
      nome: "",
      email: "",
      codigoDaUnidadeConsumidora: "",
    });
    setTimeout(() => fetchLeads(), 100);
  }

  useEffect(() => {
    fetchLeads();
  }, []);

  const hasActiveFilters =
    !!filters.nome || !!filters.email || !!filters.codigoDaUnidadeConsumidora;

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#f9fafb] via-white to-[#f3f4f6] py-10 px-4 page-transition">
      <div className="max-w-6xl mx-auto space-y-6 animate-fade-in">
        <Link href="/">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
        </Link>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-[#0a1929] tracking-tight">
              Simulações Realizadas
            </h1>
            <p className="text-lg text-gray-600 mt-2">
              Gerencie os leads e visualize os dados extraídos das faturas.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              onClick={fetchLeads}
              disabled={loading}
              className="transition-all duration-200"
            >
              <RefreshCcw
                className={`w-4 h-4 ${loading ? "animate-spin" : ""}`}
              />
            </Button>
            <Link href="/simular">
              <Button className="gap-2">
                <Plus className="w-4 h-4" /> Nova Simulação
              </Button>
            </Link>
          </div>
        </div>

        <Card className="animate-slide-up">
          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-[#0a1929] flex items-center gap-2">
                  <Search className="w-5 h-5 text-[#ff6b35]" /> Filtros
                </h2>
                {hasActiveFilters && (
                  <Button
                    variant="ghost"
                    onClick={clearFilters}
                    className="text-gray-600 hover:text-[#0a1929]"
                  >
                    <X className="w-4 h-4 mr-1" /> Limpar
                  </Button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="filter-nome">Nome</Label>
                  <Input
                    id="filter-nome"
                    placeholder="Buscar por nome..."
                    value={filters.nome}
                    onChange={(e) => handleFilterChange("nome", e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") fetchLeads();
                    }}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="filter-email">Email</Label>
                  <Input
                    id="filter-email"
                    type="email"
                    placeholder="Buscar por email..."
                    value={filters.email}
                    onChange={(e) =>
                      handleFilterChange("email", e.target.value)
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter") fetchLeads();
                    }}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="filter-codigo">Código da Unidade</Label>
                  <Input
                    id="filter-codigo"
                    placeholder="Buscar por código..."
                    value={filters.codigoDaUnidadeConsumidora}
                    onChange={(e) =>
                      handleFilterChange(
                        "codigoDaUnidadeConsumidora",
                        e.target.value
                      )
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter") fetchLeads();
                    }}
                  />
                </div>
              </div>

              <Button
                onClick={fetchLeads}
                disabled={loading}
                className="w-full md:w-auto"
              >
                <Search className="w-4 h-4 mr-2" /> Buscar
              </Button>
            </div>
          </CardContent>
        </Card>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
            <Loader2 className="w-12 h-12 animate-spin text-[#ff6b35]" />
            <p className="text-sm text-gray-600 mt-4 font-medium">
              Carregando dados...
            </p>
          </div>
        ) : leads.length === 0 ? (
          <Card className="border-dashed border-2 animate-slide-up">
            <CardContent className="flex flex-col items-center justify-center py-16 gap-4">
              <div className="bg-[#f3f4f6] p-4 rounded-full">
                <FileText className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="font-bold text-lg text-[#0a1929]">
                Nenhuma simulação encontrada
              </h3>
              <p className="text-sm text-gray-600">
                {hasActiveFilters
                  ? "Tente ajustar os filtros ou criar uma nova simulação."
                  : "Comece criando sua primeira simulação."}
              </p>
              <Link href="/simular">
                <Button> Criar Nova Simulação</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="bg-white rounded-xl border-2 border-gray-200 shadow-md overflow-hidden animate-slide-up">
            <Table>
              <TableHeader>
                <TableRow className="bg-gradient-to-r from-[#0a1929] to-[#1a2f4a]">
                  <TableHead className="text-white font-bold">
                    Cliente
                  </TableHead>
                  <TableHead className="text-white font-bold">
                    Unidades
                  </TableHead>
                  <TableHead className="text-white font-bold">Data</TableHead>
                  <TableHead className="text-right text-white font-bold">
                    Ações
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {leads.map((lead, index) => (
                  <TableRow
                    key={lead.id}
                    className="hover:bg-[#f9fafb] transition-colors duration-200"
                    style={{
                      animationDelay: `${index * 50}ms`,
                    }}
                  >
                    <TableCell className="font-semibold text-[#0a1929]">
                      <div>{lead.nomeCompleto}</div>
                      <div className="text-xs text-gray-500 font-normal">
                        {lead.email}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#fff5f2] text-[#ff6b35] border border-[#ff6b35]/20">
                        {lead.unidades.length} unidade(s)
                      </span>
                    </TableCell>
                    <TableCell className="text-gray-600">
                      {new Date(lead.createdAt).toLocaleDateString("pt-BR", {
                        day: "2-digit",
                        month: "long",
                        year: "numeric",
                      })}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        className="text-[#ff6b35] hover:bg-[#fff5f2] font-semibold"
                        onClick={() => setSelectedLead(lead)}
                      >
                        Ver Detalhes
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}

        <Modal
          isOpen={!!selectedLead}
          onClose={() => setSelectedLead(null)}
          title={
            selectedLead ? `Detalhes: ${selectedLead.nomeCompleto}` : "Detalhes"
          }
        >
          {selectedLead && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-gradient-to-br from-[#f9fafb] to-[#f3f4f6] p-6 rounded-xl border-2 border-gray-200">
                <div>
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">
                    Telefone
                  </span>
                  <p className="text-[#0a1929] font-semibold mt-1">
                    {selectedLead.telefone}
                  </p>
                </div>
                <div>
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">
                    Email
                  </span>
                  <p className="text-[#0a1929] font-semibold mt-1">
                    {selectedLead.email}
                  </p>
                </div>
                <div>
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">
                    Data de Envio
                  </span>
                  <p className="text-[#0a1929] font-semibold mt-1">
                    {new Date(selectedLead.createdAt).toLocaleString("pt-BR")}
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-xl font-bold text-[#0a1929] flex items-center gap-2">
                  <Zap className="w-6 h-6 text-[#ff6b35]" /> Unidades
                  Consumidoras
                </h3>

                {selectedLead.unidades.map((unidade, idx) => (
                  <div
                    key={unidade.id || idx}
                    className="border-2 border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
                  >
                    <div className="bg-gradient-to-r from-[#0a1929] to-[#1a2f4a] px-6 py-4 border-b-2 border-gray-200 flex justify-between items-center">
                      <span className="font-bold text-white text-lg">
                        Unidade: {unidade.codigoDaUnidadeConsumidora}
                      </span>
                      <div className="flex gap-2">
                        <span className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-lg text-white text-xs font-semibold border border-white/20">
                          {unidade.modeloFasico}
                        </span>
                        <span className="px-3 py-1 bg-[#ff6b35] rounded-lg text-white text-xs font-semibold">
                          {unidade.enquadramento}
                        </span>
                      </div>
                    </div>

                    <div className="p-0 overflow-x-auto bg-white">
                      <table className="w-full text-sm">
                        <thead className="text-xs text-gray-600 uppercase bg-gray-50 border-b-2 border-gray-200">
                          <tr>
                            <th className="px-6 py-3 text-left font-bold">
                              Mês de Referência
                            </th>
                            <th className="px-6 py-3 text-right font-bold">
                              Consumo (kWh)
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {unidade.historicoDeConsumoEmKWH?.map((hist) => (
                            <tr
                              key={hist.id}
                              className="hover:bg-[#f9fafb] transition-colors duration-150"
                            >
                              <td className="px-6 py-3 text-[#0a1929] font-medium">
                                {new Date(hist.mesDoConsumo).toLocaleDateString(
                                  "pt-BR",
                                  { month: "long", year: "numeric" }
                                )}
                              </td>
                              <td className="px-6 py-3 text-right font-semibold text-[#0a1929]">
                                {hist.consumoForaPontaEmKWH.toLocaleString(
                                  "pt-BR"
                                )}{" "}
                                kWh
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Modal>
      </div>
    </main>
  );
}
