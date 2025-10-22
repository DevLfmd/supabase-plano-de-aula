'use client';

import { useState } from 'react';
import LessonPlanForm, { FormData } from '@/components/lesson-plan-form';
import LessonPlanDisplay from '@/components/lesson-plan-display';
import { LessonPlan } from '@/lib/supabase';
import { toast } from 'sonner';
import { Toaster } from '@/components/ui/sonner';

export default function Home() {
  const [lessonPlan, setLessonPlan] = useState<LessonPlan | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async (formData: FormData) => {
    setIsLoading(true);
    setLessonPlan(null);

    try {
      const response = await fetch('/api/generate-lesson-plan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Erro ao gerar plano de aula');
      }

      setLessonPlan(result.data);
      toast.success('Plano de aula gerado com sucesso!');

      setTimeout(() => {
        document.getElementById('lesson-plan-result')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (error) {
      console.error('Erro:', error);
      toast.error(error instanceof Error ? error.message : 'Erro ao gerar plano de aula. Por favor, tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      <Toaster position="top-center" richColors />

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold tracking-tight mb-2 bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
            Planos de Aula com IA
          </h1>
          <p className="text-lg text-slate-600">
            Sistema inteligente para geração de planos de aula alinhados à BNCC
          </p>
        </div>

        <LessonPlanForm onGenerate={handleGenerate} isLoading={isLoading} />

        {lessonPlan && (
          <div id="lesson-plan-result" className="mt-12">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-center">Seu Plano de Aula</h2>
              <p className="text-center text-muted-foreground">
                Gerado com sucesso e salvo no banco de dados
              </p>
            </div>
            <LessonPlanDisplay lessonPlan={lessonPlan} />
          </div>
        )}

        {!lessonPlan && !isLoading && (
          <div className="mt-12 text-center text-muted-foreground">
            <p>Preencha o formulário acima para gerar seu primeiro plano de aula</p>
          </div>
        )}
      </div>
    </div>
  );
}
