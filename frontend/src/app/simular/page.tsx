'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { createLeadSchema, type CreateLeadFormData } from '@/lib/validations'
import { leadService } from '@/services/lead.service'
import { LoadingSpinner } from '@/components/LoadingSpinner'
import { Alert } from '@/components/Alert'

export default function SimularPage() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null)
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CreateLeadFormData>({
    resolver: zodResolver(createLeadSchema),
  })

  const onSubmit = async (data: CreateLeadFormData) => {
    try {
      setIsSubmitting(true)
      setAlert(null)

      // Validar arquivos selecionados
      if (selectedFiles.length === 0) {
        setAlert({
          type: 'error',
          message: 'Selecione pelo menos uma conta de energia',
        })
        setIsSubmitting(false)
        return
      }

      await leadService.create({
        nomeCompleto: data.nomeCompleto,
        email: data.email,
        telefone: data.telefone,
        contasDeEnergia: selectedFiles,
      })

      setAlert({
        type: 'success',
        message: 'Simulação criada com sucesso! Redirecionando...',
      })

      setTimeout(() => {
        router.push('/listagem')
      }, 2000)

      reset()
      setSelectedFiles([])
    } catch (error: any) {
      console.error('Erro ao criar lead:', error)
      setAlert({
        type: 'error',
        message: error.response?.data?.message || 'Erro ao criar simulação. Tente novamente.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setSelectedFiles(Array.from(e.target.files))
    }
  }

  const removeFile = (index: number) => {
    const newFiles = selectedFiles.filter((_, i) => i !== index)
    setSelectedFiles(newFiles)
    
    if (typeof window !== 'undefined' && window.DataTransfer) {
      const dataTransfer = new DataTransfer()
      newFiles.forEach(file => dataTransfer.items.add(file))
      const input = document.querySelector('input[type="file"]') as HTMLInputElement
      if (input) input.files = dataTransfer.files
    }
  }

  if (!isMounted) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <LoadingSpinner />
      </div>
    )
  }

  return (
    <div className="px-4 py-6">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Nova Simulação de Energia
          </h2>

          {alert && (
            <div className="mb-6">
              <Alert
                type={alert.type}
                message={alert.message}
                onClose={() => setAlert(null)}
              />
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label htmlFor="nomeCompleto" className="block text-sm font-medium text-gray-700 mb-2">
                Nome Completo *
              </label>
              <input
                {...register('nomeCompleto')}
                type="text"
                id="nomeCompleto"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 text-gray-900 bg-white"
                placeholder="João da Silva"
                disabled={isSubmitting}
                style={{ color: '#111827', backgroundColor: '#ffffff' }}
              />
              {errors.nomeCompleto && (
                <p className="mt-1 text-sm text-red-600">{errors.nomeCompleto.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email *
              </label>
              <input
                {...register('email')}
                type="email"
                id="email"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 text-gray-900 bg-white"
                placeholder="joao@email.com"
                disabled={isSubmitting}
                style={{ color: '#111827', backgroundColor: '#ffffff' }}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="telefone" className="block text-sm font-medium text-gray-700 mb-2">
                Telefone * (apenas números)
              </label>
              <input
                {...register('telefone')}
                type="tel"
                id="telefone"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 text-gray-900 bg-white"
                placeholder="11999999999"
                maxLength={11}
                disabled={isSubmitting}
                style={{ color: '#111827', backgroundColor: '#ffffff' }}
              />
              {errors.telefone && (
                <p className="mt-1 text-sm text-red-600">{errors.telefone.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="contasDeEnergia" className="block text-sm font-medium text-gray-700 mb-2">
                Contas de Energia (PDF) *
              </label>
              <div className="mt-2 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-primary-500 transition-colors">
                <div className="space-y-1 text-center">
                  <svg
                    className="mx-auto h-12 w-12 text-gray-400"
                    stroke="currentColor"
                    fill="none"
                    viewBox="0 0 48 48"
                  >
                    <path
                      d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <div className="flex text-sm text-gray-600">
                    <label
                      htmlFor="contasDeEnergia"
                      className="relative cursor-pointer bg-white rounded-md font-medium text-primary-600 hover:text-primary-500"
                    >
                      <span>Selecione os arquivos</span>
                      <input
                        id="contasDeEnergia"
                        type="file"
                        multiple
                        accept="application/pdf"
                        className="sr-only"
                        onChange={handleFileChange}
                        disabled={isSubmitting}
                      />
                    </label>
                    <p className="pl-1">ou arraste aqui</p>
                  </div>
                  <p className="text-xs text-gray-500">PDF até 10MB cada (máximo 10 arquivos)</p>
                </div>
              </div>
              {selectedFiles.length === 0 && isSubmitting && (
                <p className="mt-1 text-sm text-red-600">Pelo menos uma conta deve ser enviada</p>
              )}

              {selectedFiles.length > 0 && (
                <div className="mt-4 space-y-2">
                  <p className="text-sm font-medium text-gray-700">
                    Arquivos selecionados ({selectedFiles.length}):
                  </p>
                  {selectedFiles.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-2 bg-gray-50 rounded-lg"
                    >
                      <span className="text-sm text-gray-600 truncate">{file.name}</span>
                      <button
                        type="button"
                        onClick={() => removeFile(index)}
                        className="ml-2 text-red-600 hover:text-red-800"
                        disabled={isSubmitting}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center">
                    <LoadingSpinner size="sm" />
                    <span className="ml-2">Processando...</span>
                  </div>
                ) : (
                  'Criar Simulação'
                )}
              </button>
              <button
                type="button"
                onClick={() => router.push('/listagem')}
                disabled={isSubmitting}
                className="px-6 py-3 border-2 border-gray-300 rounded-lg font-semibold hover:bg-gray-50 disabled:opacity-50 transition-colors"
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
