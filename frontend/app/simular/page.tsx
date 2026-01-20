'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { createSimulation, getInformacaoFatura } from '@/lib/api';
import { InformacaoDaFatura, SolicitarSimulacaoDeCompensacaoEnergeticaInput } from '../dtos/solicitacao';

export default function SimularPage() {
  const [solicitacao, setSolicitacao] = useState<SolicitarSimulacaoDeCompensacaoEnergeticaInput>({
    nomeCompleto: '',
    email: '',
    telefone: '',
    informacoesDaFatura: [],
  });
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [successId, setSuccessId] = useState<string | null>(null);

  useEffect(() => {
    if (!successId) return;
    const timer = window.setTimeout(() => setSuccessId(null), 4000);
    return () => window.clearTimeout(timer);
  }, [successId]);

  useEffect(() => {
    if (!error) return;
    const timer = window.setTimeout(() => setError(''), 4000);
    return () => window.clearTimeout(timer);
  }, [error]);

  const canSubmit = useMemo(() => {
    const hasBasics = solicitacao?.nomeCompleto.trim() && solicitacao?.email.trim() && solicitacao?.telefone.trim();
    const filledAccounts = solicitacao?.informacoesDaFatura.map((a) => a).filter(Boolean);
    return Boolean(hasBasics && filledAccounts?.length > 0 && !loading);
  }, [solicitacao.nomeCompleto, solicitacao.email, solicitacao.telefone, solicitacao.informacoesDaFatura, loading]);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const conta = await getInformacaoFatura(file);

    const invoice = Array.isArray(conta.invoice) ? conta.invoice : [];
    const historicoDeConsumoEmKWH = invoice.slice(0, 12).map((item: any) => ({
      consumoForaPontaEmKWH: Number(item.consumo_fp),
      mesDoConsumo: new Date(item.consumo_date),
    }));
    const fatura: InformacaoDaFatura = {
      codigoDaUnidadeConsumidora: conta.unit_key,
      modeloFasico: conta.phaseModel,
      enquadramento: conta.chargingModel,
      mesDeReferencia: invoice[0] ? new Date(invoice[0].consumo_date) : new Date(),
      consumoEmReais: Number(conta.valor),
      historicoDeConsumoEmKWH,
    };
    setSolicitacao((prev) => ({
      ...prev,
      informacoesDaFatura: [...prev.informacoesDaFatura, fatura],
    }));
    e.target.value = '';

  }

  function addAccount() {
    fileInputRef.current?.click();
  }

  function removeAccount(i: number) {
    setSolicitacao((prev) => ({
      ...prev,
      informacoesDaFatura: prev.informacoesDaFatura.filter((_, idx) => idx !== i),
    }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSuccessId(null);
    setLoading(true);
    try {
      const lead = await createSimulation(solicitacao);
      setSuccessId(lead.id);
    } catch (err: any) {
      const rawMessage = err?.message ?? err;
      let message = '';
      if (typeof rawMessage === 'string') {
        try {
          const parsed = JSON.parse(rawMessage);
          if (typeof parsed?.message === 'string') {
            message = parsed.message;
          } else if (Array.isArray(parsed?.message)) {
            message = parsed.message.join(', ');
          } else {
            message = rawMessage;
          }
        } catch {
          message = rawMessage;
        }
      } else if (Array.isArray(rawMessage)) {
        message = rawMessage.join(', ');
      } else {
        message = JSON.stringify(rawMessage);
      }
      setError(message || 'Erro ao criar simulação');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Criar Simulação</h1>
          <p className="text-slate-600">
            Preencha os dados do usuário que deseja simular.
          </p>
        </div>
        <Link className="btn btn-secondary" href="/listagem">
          Ir para Listagem
        </Link>
      </div>

      <form onSubmit={onSubmit} className="card p-6 space-y-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label className="text-sm font-medium">Nome</label>
            <input
              className="input mt-1"
              value={solicitacao.nomeCompleto}
              onChange={(e) => setSolicitacao((prev) => ({ ...prev, nomeCompleto: e.target.value }))}
              placeholder="Nome Completo"
            />
          </div>
          <div>
            <label className="text-sm font-medium">Email</label>
            <input
              className="input mt-1"
              value={solicitacao.email}
              onChange={(e) => setSolicitacao((prev) => ({ ...prev, email: e.target.value }))}
              placeholder="exemplo@email.com"
            />
          </div>
          <div>
            <label className="text-sm font-medium">Telefone</label>
            <input
              className="input mt-1"
              value={solicitacao.telefone}
              onChange={(e) => setSolicitacao((prev) => ({ ...prev, telefone: e.target.value }))}
              placeholder="11 99999-0000"
            />
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium">Contas de energia</h2>
            <button type="button" className="btn btn-secondary" onClick={addAccount}>
              + Adicionar
            </button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf"
            onChange={handleFileChange}
            className="hidden"
          />

          <div className="space-y-3">
            {solicitacao.informacoesDaFatura.map((fatura, i) => (
              <div key={i} className="flex gap-2">
                {solicitacao.informacoesDaFatura?.length > 0 && (
                  <>
                  <input
                  className="input"
                  value={'Código da unidade consumidora: ' + fatura.codigoDaUnidadeConsumidora}
                  readOnly
                  placeholder="Ex.: UC:3512345678|KWH:420|DIST:ENEL"
                  />

                  <button type="button" className="btn btn-secondary" onClick={() => removeAccount(i)}>
                    Remover
                  </button>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>

        {error && (
          <div className="fixed right-6 top-20 z-50 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800 shadow-lg">
            <div>{error}</div>
            <button
              type="button"
              className="text-red-900/70 hover:text-red-900"
              onClick={() => setError('')}
              aria-label="Fechar"
            >
              ✕
            </button>
          </div>
        )}
        {successId && (
          <div className="fixed right-6 top-6 z-50 flex items-start gap-3 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900 shadow-lg">
            <div>
              Simulação criada com sucesso! 
            </div>
            <button
              type="button"
              className="text-emerald-900/70 hover:text-emerald-900"
              onClick={() => setSuccessId(null)}
              aria-label="Fechar"
            >
              ✕
            </button>
          </div>
        )}

        <div className="flex items-center gap-3">
          <button className="btn btn-primary" disabled={!canSubmit}>
            {loading ? 'Enviando...' : 'Criar simulação'}
          </button>
        </div>
      </form>
    </div>
  );
}
