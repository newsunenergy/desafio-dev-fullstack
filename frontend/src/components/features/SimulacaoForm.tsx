"use client";

import { useForm, SubmitHandler, Resolver, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UploadCloud, CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { simulacaoSchema, type SimulacaoFormData } from "@/schemas/simulacao";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { api } from "@/lib/api";
import axios from "axios";
import { useRouter } from "next/navigation";

export function SimulacaoForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<SimulacaoFormData>({
    resolver: zodResolver(simulacaoSchema) as Resolver<SimulacaoFormData>,
  });

  const arquivosSelecionados = useWatch({
    control,
    name: "arquivos",
  });

  const onSubmit: SubmitHandler<SimulacaoFormData> = async (data) => {
    try {
      const formData = new FormData();

      formData.append("nomeCompleto", data.nomeCompleto);
      formData.append("email", data.email);
      formData.append("telefone", data.telefone);

      Array.from(data.arquivos).forEach((arquivo) => {
        formData.append("files", arquivo);
      });

      await api.post("/leads", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("Simulação enviada com sucesso! Estamos processando suas faturas.", {
        duration: 4000,
      });
      reset();
      setTimeout(() => {
        router.push("/listagem");
      }, 1500);
    } catch (error) {
      let errorMessage = "Erro ao enviar simulação. Tente novamente.";

      if (axios.isAxiosError(error)) {
        const responseData = error.response?.data as { message?: string } | undefined;
        errorMessage = responseData?.message || errorMessage;
      } else if (error instanceof Error) {
        errorMessage = error.message;
      }

      toast.error(errorMessage, {
        duration: 5000,
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6 max-w-2xl mx-auto p-8 bg-white shadow-lg rounded-xl border-2 border-gray-200 animate-slide-up"
    >
      <div className="space-y-6">
        <div className="pb-4 border-b-2 border-gray-200">
          <h2 className="text-2xl font-bold text-[#0a1929]">Seus Dados</h2>
          <p className="text-sm text-gray-600 mt-1">
            Preencha suas informações para processarmos a simulação
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="nome">
              Nome Completo <span className="text-[#ef4444]">*</span>
            </Label>
            <Input
              id="nome"
              error={!!errors.nomeCompleto}
              {...register("nomeCompleto")}
              placeholder="Ex: João da Silva"
              className="transition-all duration-200"
            />
            {errors.nomeCompleto && (
              <div className="flex items-center gap-1 text-[#ef4444] text-xs font-medium mt-1 animate-slide-in">
                <span>•</span>
                <span>{errors.nomeCompleto.message}</span>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">
              E-mail <span className="text-[#ef4444]">*</span>
            </Label>
            <Input
              id="email"
              type="email"
              error={!!errors.email}
              {...register("email")}
              placeholder="joao@email.com"
              className="transition-all duration-200"
            />
            {errors.email && (
              <div className="flex items-center gap-1 text-[#ef4444] text-xs font-medium mt-1 animate-slide-in">
                <span>•</span>
                <span>{errors.email.message}</span>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="tel">
              Telefone <span className="text-[#ef4444]">*</span>
            </Label>
            <Input
              id="tel"
              error={!!errors.telefone}
              {...register("telefone")}
              placeholder="(11) 99999-9999"
              className="transition-all duration-200"
            />
            {errors.telefone && (
              <div className="flex items-center gap-1 text-[#ef4444] text-xs font-medium mt-1 animate-slide-in">
                <span>•</span>
                <span>{errors.telefone.message}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-6 pt-6 border-t-2 border-gray-200">
        <div className="pb-4">
          <h2 className="text-2xl font-bold text-[#0a1929]">
            Upload da Conta de Energia
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Envie uma ou mais faturas em PDF ou imagem (até 5MB cada)
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="file">
            Fatura de Energia <span className="text-[#ef4444]">*</span>
          </Label>

          <div
            className={`
              border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center transition-all duration-300 cursor-pointer relative
              ${
                errors.arquivos
                  ? "border-[#ef4444] bg-[#fee2e2]/20 hover:bg-[#fee2e2]/30"
                  : "border-gray-300 bg-gray-50 hover:border-[#ff6b35] hover:bg-[#fff5f2]"
              }
              ${arquivosSelecionados && arquivosSelecionados.length > 0 ? "border-[#10b981] bg-[#d1fae5]/20" : ""}
            `}
          >
            {arquivosSelecionados && arquivosSelecionados.length > 0 ? (
              <>
                <CheckCircle2 className="h-12 w-12 text-[#10b981] mb-3" />
                <span className="text-base font-semibold text-[#10b981]">
                  {arquivosSelecionados.length} arquivo(s) selecionado(s)
                </span>
                <span className="text-xs text-gray-500 mt-1">
                  Clique para alterar os arquivos
                </span>
              </>
            ) : (
              <>
                <UploadCloud className="h-12 w-12 text-gray-400 mb-3" />
                <span className="text-sm font-semibold text-[#0a1929]">
                  Clique para selecionar ou arraste arquivos
                </span>
                <span className="text-xs text-gray-500 mt-1">
                  PDF, PNG, JPG (até 5MB cada)
                </span>
              </>
            )}

            <input
              id="file"
              type="file"
              multiple
              accept=".pdf,.png,.jpg,.jpeg"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              {...register("arquivos")}
            />
          </div>

          {errors.arquivos && (
            <div className="flex items-center gap-1 text-[#ef4444] text-xs font-medium mt-2 animate-slide-in bg-[#fee2e2] p-2 rounded-lg border border-[#ef4444]/20">
              <span>•</span>
              <span>{errors.arquivos.message as string}</span>
            </div>
          )}
        </div>
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full h-12 text-base font-bold shadow-lg hover:shadow-xl transition-all duration-300"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            Enviando simulação...
          </>
        ) : (
          "Enviar para Análise"
        )}
      </Button>
    </form>
  );
}
