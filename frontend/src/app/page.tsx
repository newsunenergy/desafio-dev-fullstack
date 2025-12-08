import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Zap } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#f9fafb] via-white to-[#f3f4f6] page-transition">
      <div className="text-center space-y-8 px-4 animate-slide-up">
        <div className="flex justify-center items-center gap-3 mb-4">
          <Zap className="w-12 h-12 text-[#ff6b35]" />
          <h1 className="text-5xl font-bold text-[#0a1929]">
            NewSun Energy
          </h1>
        </div>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Simule seu plano de compensação energética de forma rápida e fácil
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link href="/simular">
            <Button size="lg" className="text-lg px-8 py-6">
              Nova Simulação
            </Button>
          </Link>
          <Link href="/listagem">
            <Button variant="outline" size="lg" className="text-lg px-8 py-6">
              Ver Simulações
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
