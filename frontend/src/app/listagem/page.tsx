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
  }

  useEffect(() => {
    fetchLeads();
  }, []);

  const hasActiveFilters =
    !!filters.nome || !!filters.email || !!filters.codigoDaUnidadeConsumidora;

  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
              Simulações Realizadas
            </h1>
            <p className="text-gray-500 mt-1">
              Gerencie os leads e visualize os dados extraídos.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={fetchLeads} disabled={loading}>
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

        {/* Filtros */}
        <Card>
          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold flex items-center gap-2">
                  <Search className="w-5 h-5" /> Filtros
                </h2>
                {hasActiveFilters && (
                  <Button
                    variant="ghost"
                    onClick={clearFilters}
                    className="text-gray-500"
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
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-blue-600" />
            <p className="text-sm text-gray-500 mt-4">Carregando dados...</p>
          </div>
        ) : leads.length === 0 ? (
          <Card className="border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-16 gap-4">
              <div className="bg-gray-100 p-4 rounded-full">
                <FileText className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="font-semibold text-gray-900">
                Nenhuma simulação encontrada
              </h3>
              <Link href="/simular">
                <Button variant="outline">Criar a primeira</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="bg-white rounded-md border shadow-sm overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Unidades</TableHead>
                  <TableHead>Data</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {leads.map((lead) => (
                  <TableRow key={lead.id}>
                    <TableCell className="font-medium text-gray-900">
                      <div>{lead.nomeCompleto}</div>
                      <div className="text-xs text-gray-500 font-normal">
                        {lead.email}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                        {lead.unidades.length} unidade(s)
                      </span>
                    </TableCell>
                    <TableCell className="text-gray-500">
                      {new Date(lead.createdAt).toLocaleDateString("pt-BR")}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        className="text-blue-600 hover:bg-blue-50"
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
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-gray-50 p-4 rounded-lg">
                <div>
                  <span className="text-xs font-bold text-gray-500 uppercase">
                    Telefone
                  </span>
                  <p className="text-gray-900">{selectedLead.telefone}</p>
                </div>
                <div>
                  <span className="text-xs font-bold text-gray-500 uppercase">
                    Email
                  </span>
                  <p className="text-gray-900">{selectedLead.email}</p>
                </div>
                <div>
                  <span className="text-xs font-bold text-gray-500 uppercase">
                    Data de Envio
                  </span>
                  <p className="text-gray-900">
                    {new Date(selectedLead.createdAt).toLocaleString("pt-BR")}
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Zap className="w-5 h-5 text-yellow-500" /> Unidades
                  Consumidoras
                </h3>

                {selectedLead.unidades.map((unidade, idx) => (
                  <div
                    key={unidade.id || idx}
                    className="border rounded-lg overflow-hidden"
                  >
                    <div className="bg-gray-100 px-4 py-2 border-b flex justify-between items-center">
                      <span className="font-bold text-gray-700">
                        Unidade: {unidade.codigoDaUnidadeConsumidora}
                      </span>
                      <div className="flex gap-2 text-xs">
                        <span className="px-2 py-1 bg-white rounded border border-gray-300">
                          {unidade.modeloFasico}
                        </span>
                        <span className="px-2 py-1 bg-white rounded border border-gray-300">
                          {unidade.enquadramento}
                        </span>
                      </div>
                    </div>

                    <div className="p-0 overflow-x-auto">
                      <table className="w-full text-sm text-left">
                        <thead className="text-xs text-gray-500 uppercase bg-gray-50 border-b">
                          <tr>
                            <th className="px-4 py-2">Mês de Referência</th>
                            <th className="px-4 py-2 text-right">
                              Consumo (kWh)
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y">
                          {unidade.historicoDeConsumoEmKWH?.map((hist) => (
                            <tr key={hist.id}>
                              <td className="px-4 py-2">
                                {new Date(hist.mesDoConsumo).toLocaleDateString(
                                  "pt-BR",
                                  { month: "long", year: "numeric" }
                                )}
                              </td>
                              <td className="px-4 py-2 text-right font-medium">
                                {hist.consumoForaPontaEmKWH} kWh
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
