import { SimulacaoForm } from "@/components/features/SimulacaoForm";

export default function SimularPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">Nova Simulação</h1>
          <p className="text-gray-500 mt-2">
            Preencha os dados do cliente e o histórico de consumo para gerar a
            simulação.
          </p>
        </div>

        <SimulacaoForm />
      </div>
    </main>
  );
}
