import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#f9fafb] via-white to-[#f3f4f6] page-transition">
      <div className="text-center space-y-8 px-4 animate-slide-up">
        <div className="flex justify-center mb-4">
          <Image
            src="/logo-new-sun-blue.png"
            alt="NewSun Energy Logo"
            width={600}
            height={200}
            priority
            className="w-auto h-auto max-w-[280px] md:max-w-[450px]"
          />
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
