'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { listSimulations} from '@/lib/api';
import { Lead } from '../models/lead';
import { FilterSolicitacao, ListSolicitacao } from '../dtos/listagem';

export default function ListagemPage() {
  const [items, setItems] = useState<ListSolicitacao[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [filters, setFilters] = useState<FilterSolicitacao>({
    nomeCompleto: '',
    email: '',
    codigoDaUnidadeConsumidora: '',
  });
  const [take, setTake] = useState(20);
  const [skip, setSkip] = useState(0);

  const query = useMemo(
    () => ({
      nomeCompleto: filters.nomeCompleto,
      email: filters.email,
      unidadeConsumidora: filters.codigoDaUnidadeConsumidora,
      take,
      skip,
    }),
    [filters, take, skip]
  );

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const res = await listSimulations(query);
      const mapped = res.data.map<ListSolicitacao>((lead: Lead) => ({
        id: lead.id,
        nomeCompleto: lead.nomeCompleto,
        email: lead.email,
        telefone: lead.telefone,
        codigoDaUnidadeConsumidora: lead.unidades.map((u) => u.codigoDaUnidadeConsumidora).join(', '),
      }));
      setItems(mapped);
      setTotal(res.total);
    } catch (e: any) {
      setError(e?.message || 'Erro ao carregar');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [skip, take]);

  function onSearch(e: React.FormEvent) {
    e.preventDefault();
    setSkip(0);
    load();
  }

  const canPrev = skip > 0;
  const canNext = skip + take < total;

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Listagem de Simulações</h1>
          <p className="text-slate-600 text-sm">Filtros por nome, email e código da unidade consumidora.</p>
        </div>
        <Link className="btn btn-primary" href="/simular">
          Nova simulação
        </Link>
      </div>

      <form onSubmit={onSearch} className="card p-4 space-y-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <div>
            <label className="text-sm font-medium">Nome Completo</label>
            <input
              className="input mt-1"
              value={filters.nomeCompleto}
              onChange={(e) => setFilters((prev) => ({ ...prev, nomeCompleto: e.target.value }))}
              placeholder="Nome Completo"
            />
          </div>
          <div>
            <label className="text-sm font-medium">Email</label>
            <input
              className="input mt-1"
              value={filters.email}
              onChange={(e) => setFilters((prev) => ({ ...prev, email: e.target.value }))}
              placeholder="email@exemplo.com"
            />
          </div>
          <div>
            <label className="text-sm font-medium">Unidade consumidora</label>
            <input
              className="input mt-1"
              value={filters.codigoDaUnidadeConsumidora}
              onChange={(e) => setFilters((prev) => ({ ...prev, codigoDaUnidadeConsumidora: e.target.value }))}
              placeholder="código"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button className="btn btn-primary" disabled={loading}>
            {loading ? 'Buscando...' : 'Aplicar filtros'}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setFilters({
                nomeCompleto: '',
                email: '',
                codigoDaUnidadeConsumidora: '',
              });
              setSkip(0);
              load();
            }}
          >
            Limpar
          </button>

          <div className="ml-auto flex items-center gap-2 text-sm">
            <span className="text-slate-600">Por página</span>
            <select className="input" value={take} onChange={(e) => setTake(Number(e.target.value))}>
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
          </div>
        </div>
      </form>

      {error && <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">{error}</div>}

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th className="px-4 py-3 text-left">Nome</th>
                <th className="px-4 py-3 text-left">Email</th>
                <th className="px-4 py-3 text-left">Telefone</th>
                <th className="px-4 py-3 text-left">Unidades (códigos)</th>
                <th className="px-4 py-3 text-right">Ações</th>
              </tr>
            </thead>
            <tbody>
              {items.map((it) => (
                <tr key={it.id} className="border-t border-slate-200">
                  <td className="px-4 py-3">{it.nomeCompleto}</td>
                  <td className="px-4 py-3">{it.email}</td>
                  <td className="px-4 py-3">{it.telefone}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-mono">
                      {it.codigoDaUnidadeConsumidora || '-'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link className="btn btn-secondary" href={`/listagem/${it.id}`} aria-label="Visualizar">
                      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4">
                        <path
                          fill="currentColor"
                          d="M12 5C6 5 2 12 2 12s4 7 10 7 10-7 10-7-4-7-10-7Zm0 12a5 5 0 1 1 0-10 5 5 0 0 1 0 10Zm0-8a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"
                        />
                      </svg>
                    </Link>
                  </td>
                </tr>
              ))}
              {items.length === 0 && !loading && (
                <tr>
                  <td className="px-4 py-6 text-center text-slate-500" colSpan={6}>
                    Nenhum registro encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 p-4 text-sm">
          <span className="text-slate-600">
            Total: <b>{total}</b>
          </span>
          <div className="flex items-center gap-2">
            <button className="btn btn-secondary" disabled={!canPrev || loading} onClick={() => setSkip(Math.max(0, skip - take))}>
              Anterior
            </button>
            <button className="btn btn-secondary" disabled={!canNext || loading} onClick={() => setSkip(skip + take)}>
              Próxima
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
