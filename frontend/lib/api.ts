import { InformacaoDaFatura, SolicitarSimulacaoDeCompensacaoEnergeticaInput } from "@/app/dtos/solicitacao";
import { Lead } from "@/app/models/lead";


const base = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001';
const apiMagicPdf = 'https://magic-pdf.solarium.newsun.energy/v1';

export async function getInformacaoFatura(file: Blob): Promise<any> {
  const form = new FormData();
  const filename = file instanceof File ? file.name : 'arquivo.pdf';
  form.append('file', file, filename);
  const res = await fetch(`${apiMagicPdf}/magic-pdf`, {
    method: 'POST',
    body: form,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Erro ${res.status}`);
  }
  return res.json();
}

export async function createSimulation(solicitacao: SolicitarSimulacaoDeCompensacaoEnergeticaInput): Promise<Lead> {
  const res = await fetch(`${base}/simulations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(solicitacao),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Erro ${res.status}`);
  }
  return res.json();
}

export async function listSimulations(query: {
  name?: string;
  email?: string;
  phone?: string;
  unidadeConsumidora?: string;
  skip?: number;
  take?: number;
}): Promise<{ data: Lead[]; total: number }> {
  const params = new URLSearchParams();
  Object.entries(query).forEach(([k, v]) => {
    if (v === undefined || v === null || v === '') return;
    params.set(k, String(v));
  });
  const res = await fetch(`${base}/simulations?${params.toString()}`, {
    cache: 'no-store',
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Erro ${res.status}`);
  }
  return res.json();
}

export async function getSimulation(id: string): Promise<Lead> {
  const res = await fetch(`${base}/simulations/${id}`, { cache: 'no-store' });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Erro ${res.status}`);
  }
  return res.json();
}
