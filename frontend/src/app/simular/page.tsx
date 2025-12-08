import { SimulacaoForm } from "@/components/features/SimulacaoForm";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SimularPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#f9fafb] via-white to-[#f3f4f6] py-10 px-4 page-transition">
      <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
        <div className="mb-6">
          <Link href="/">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
          </Link>
          <div className="text-center">
            <h1 className="text-4xl font-bold text-[#0a1929] mb-2">
              Nova Simulação
            </h1>
            <p className="text-lg text-gray-600">
              Preencha os dados do cliente e envie as faturas de energia para
              gerar a simulação.
            </p>
          </div>
        </div>

        <SimulacaoForm />
      </div>
    </main>
  );
}
