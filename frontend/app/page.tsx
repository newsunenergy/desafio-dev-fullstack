import Link from 'next/link';

export default function Home() {
  return (
    <>
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">Simulação de compensação energética</h1>
      <p className="text-slate-600">
        Use o menu abaixo para criar uma nova simulação ou consultar as simulações registradas.
      </p>
      <div className="flex gap-3">
        <Link href="/simular" className="btn btn-primary">
          Nova Simulação
        </Link>
        <Link href="/listagem" className="btn btn-secondary">
          Listar Simulações
        </Link>
      </div>
    </div>
    </>
  )
}
