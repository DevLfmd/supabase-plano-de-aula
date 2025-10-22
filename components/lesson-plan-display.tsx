'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { LessonPlan } from '@/lib/supabase';
import { BookOpen, Target, ListChecks, ClipboardCheck, Clock, Users, Calendar } from 'lucide-react';

interface LessonPlanDisplayProps {
  lessonPlan: LessonPlan;
}

export default function LessonPlanDisplay({ lessonPlan }: LessonPlanDisplayProps) {
  return (
    <div className="space-y-6 w-full">
      <Card className="border-2 border-primary">
        <CardHeader>
          <div className="flex flex-col space-y-4">
            <div className="flex items-start justify-between">
              <CardTitle className="text-3xl">{lessonPlan.title}</CardTitle>
              <Badge variant="secondary" className="text-sm">
                {lessonPlan.subject}
              </Badge>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{lessonPlan.grade_level}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>{lessonPlan.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                <span>{lessonPlan.student_count} alunos</span>
              </div>
            </div>
          </div>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            <CardTitle>Introdução Lúdica</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-base leading-relaxed whitespace-pre-wrap">{lessonPlan.ludic_introduction}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Target className="h-5 w-5 text-primary" />
            <CardTitle>Objetivo de Aprendizagem (BNCC)</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-base leading-relaxed whitespace-pre-wrap">{lessonPlan.bncc_objective}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <ListChecks className="h-5 w-5 text-primary" />
            <CardTitle>Passo a Passo da Atividade</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {lessonPlan.activity_steps.map((step, index) => (
              <div key={index} className="relative pl-8 pb-6 last:pb-0">
                {index !== lessonPlan.activity_steps.length - 1 && (
                  <div className="absolute left-3 top-8 bottom-0 w-0.5 bg-border" />
                )}
                <div className="absolute left-0 top-0 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                  {step.step_number}
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold">Passo {step.step_number}</h4>
                    <Badge variant="outline" className="text-xs">
                      {step.duration}
                    </Badge>
                  </div>
                  <p className="text-base leading-relaxed">{step.description}</p>
                  {step.materials && step.materials.length > 0 && (
                    <div className="mt-2">
                      <p className="text-sm font-medium text-muted-foreground mb-1">Materiais:</p>
                      <ul className="list-disc list-inside text-sm space-y-1">
                        {step.materials.map((material, idx) => (
                          <li key={idx}>{material}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <ClipboardCheck className="h-5 w-5 text-primary" />
            <CardTitle>Rubrica de Avaliação</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {lessonPlan.evaluation_rubric.map((rubric, index) => (
              <div key={index}>
                {index > 0 && <Separator className="my-6" />}
                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">{rubric.criterion}</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-red-50 border border-red-200">
                      <p className="font-medium text-red-900 mb-2">Insuficiente</p>
                      <p className="text-sm text-red-800">{rubric.levels.insufficient}</p>
                    </div>
                    <div className="p-4 rounded-lg bg-yellow-50 border border-yellow-200">
                      <p className="font-medium text-yellow-900 mb-2">Em Desenvolvimento</p>
                      <p className="text-sm text-yellow-800">{rubric.levels.developing}</p>
                    </div>
                    <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                      <p className="font-medium text-blue-900 mb-2">Proficiente</p>
                      <p className="text-sm text-blue-800">{rubric.levels.proficient}</p>
                    </div>
                    <div className="p-4 rounded-lg bg-green-50 border border-green-200">
                      <p className="font-medium text-green-900 mb-2">Avançado</p>
                      <p className="text-sm text-green-800">{rubric.levels.advanced}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {lessonPlan.additional_notes && (
        <Card>
          <CardHeader>
            <CardTitle>Observações Adicionais</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-base leading-relaxed whitespace-pre-wrap">{lessonPlan.additional_notes}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
