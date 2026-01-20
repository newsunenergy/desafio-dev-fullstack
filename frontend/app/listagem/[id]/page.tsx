'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getSimulation} from '@/lib/api';
import { Lead } from '@/app/models/lead';

export default function DetailPage({ params }: { params: { id: string } }) {
  const [item, setItem] = useState<Lead | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const formatMonth = (value: Date | string) => {
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) return String(value);
    return parsed.toLocaleDateString('pt-BR', { month: '2-digit', year: 'numeric' });
  };

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const res = await getSimulation(params.id);
        setItem(res);
      } catch (e: any) {
        setError(e?.message || 'Erro ao carregar');
      } finally {
        setLoading(false);
      }
    })();
  }, [params.id]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Detalhe da simulação</h1>
        <Link className="btn btn-secondary" href="/listagem">
          Voltar
        </Link>
      </div>

      {loading && <div className="card p-4 text-sm text-slate-600">Carregando...</div>}
      {error && <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">{error}</div>}

      {item && (
        <div className="card p-5 space-y-4">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div>
              <div className="text-xs text-slate-500">Nome</div>
              <div className="text-sm">{item.nomeCompleto}</div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Email</div>
              <div className="text-sm">{item.email}</div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Telefone</div>
              <div className="text-sm">{item.telefone}</div>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-4">
            <h2 className="text-sm font-medium mb-2">Contas</h2>
            <div className="space-y-3">
              {item.unidades.map((u) => (
                <div key={u.id} className="rounded-lg border border-slate-200 p-3">
                  <div className="text-xs text-slate-500">Código da Unidade Consumidora</div>
                  <div className="font-mono text-xs break-all">{u.codigoDaUnidadeConsumidora}</div>

                  <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <div className="text-xs text-slate-500">Enquadramento</div>
                      <div className="font-mono">{u.enquadramento}</div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500">Modelo Fásico</div>
                      <div>{u.modeloFasico}</div>
                    </div>
                  </div>

                  <div className="mt-3">
                    <div className="text-xs text-slate-500">Histórico de Consumo (KWH)</div>
                    {u.historicoDeConsumoEmKWH.length === 0 ? (
                      <div className="mt-1 text-xs text-slate-400">Sem histórico</div>
                    ) : (
                      <div className="mt-2 max-h-[168px] space-y-2 overflow-y-auto text-sm">
                        {u.historicoDeConsumoEmKWH.map((consumo, index) => (
                          <div key={`${u.id}-${index}`} className="flex items-center justify-between rounded-md bg-slate-50 px-2 py-1">
                            <div className="text-xs text-slate-500">{formatMonth(consumo.mesDoConsumo)}</div>
                            <div className="font-mono">{consumo.consumoForaPontaEmKWH}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
