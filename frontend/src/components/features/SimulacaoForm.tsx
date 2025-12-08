"use client";

import { useForm, SubmitHandler, Resolver, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UploadCloud } from "lucide-react";
import { toast } from "sonner";
import { simulacaoSchema, type SimulacaoFormData } from "@/schemas/simulacao";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { api } from "@/lib/api";
import axios from "axios";

export function SimulacaoForm() {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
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

      toast.success("Simulação enviada! Estamos processando suas faturas.");
    } catch (error) {
      let errorMessage = "Erro ao enviar simulação. Tente novamente.";

      if (axios.isAxiosError(error)) {
        const responseData = error.response?.data as { message?: string } | undefined;
        errorMessage = responseData?.message || errorMessage;
      } else if (error instanceof Error) {
        errorMessage = error.message;
      }

      toast.error(errorMessage);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6 max-w-lg mx-auto p-6 bg-white shadow rounded-lg"
    >
      <div className="space-y-4">
        <h2 className="text-xl font-semibold border-b pb-2">Seus Dados</h2>

        <div className="space-y-2">
          <Label htmlFor="nome">Nome Completo</Label>
          <Input
            id="nome"
            {...register("nomeCompleto")}
            placeholder="Ex: João da Silva"
          />
          {errors.nomeCompleto && (
            <span className="text-red-500 text-xs">
              {errors.nomeCompleto.message}
            </span>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">E-mail</Label>
          <Input
            id="email"
            type="email"
            {...register("email")}
            placeholder="joao@email.com"
          />
          {errors.email && (
            <span className="text-red-500 text-xs">{errors.email.message}</span>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="tel">Telefone</Label>
          <Input
            id="tel"
            {...register("telefone")}
            placeholder="(11) 99999-9999"
          />
          {errors.telefone && (
            <span className="text-red-500 text-xs">
              {errors.telefone.message}
            </span>
          )}
        </div>
      </div>

      <div className="space-y-4 pt-4">
        <h2 className="text-xl font-semibold border-b pb-2">
          Upload da Conta de Energia
        </h2>

        <div className="space-y-2">
          <Label htmlFor="file">Fatura de Energia (PDF ou Imagem)</Label>

          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center text-center hover:bg-gray-50 transition cursor-pointer relative">
            <UploadCloud className="h-10 w-10 text-gray-400 mb-2" />
            <span className="text-sm text-gray-600 font-medium">
              Clique para selecionar ou arraste arquivos
            </span>
            <span className="text-xs text-gray-400 mt-1">
              (PDF, PNG, JPG até 5MB)
            </span>

            <input
              id="file"
              type="file"
              multiple
              accept=".pdf,.png,.jpg,.jpeg"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              {...register("arquivos")}
            />
          </div>

          {arquivosSelecionados && arquivosSelecionados.length > 0 && (
            <div className="mt-2 text-sm text-blue-600 bg-blue-50 p-2 rounded">
              {arquivosSelecionados.length} arquivo(s) selecionado(s).
            </div>
          )}

          {errors.arquivos && (
            <span className="text-red-500 text-xs block mt-1">
              {errors.arquivos.message as string}
            </span>
          )}
        </div>
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? "Enviando..." : "Enviar para Análise"}
      </Button>
    </form>
  );
}
