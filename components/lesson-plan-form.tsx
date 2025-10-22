'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';

interface LessonPlanFormProps {
  onGenerate: (data: FormData) => Promise<void>;
  isLoading: boolean;
}

export interface FormData {
  title: string;
  subject: string;
  grade_level: string;
  duration: string;
  student_count: number;
  learning_goals: string;
  prerequisites: string;
  special_needs?: string;
}

const SUBJECTS = [
  'Língua Portuguesa',
  'Matemática',
  'Ciências',
  'História',
  'Geografia',
  'Arte',
  'Educação Física',
  'Inglês',
];

const GRADE_LEVELS = [
  '1º ano - EF',
  '2º ano - EF',
  '3º ano - EF',
  '4º ano - EF',
  '5º ano - EF',
  '6º ano - EF',
  '7º ano - EF',
  '8º ano - EF',
  '9º ano - EF',
];

export default function LessonPlanForm({ onGenerate, isLoading }: LessonPlanFormProps) {
  const [formData, setFormData] = useState<FormData>({
    title: '',
    subject: '',
    grade_level: '',
    duration: '50 minutos',
    student_count: 30,
    learning_goals: '',
    prerequisites: '',
    special_needs: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onGenerate(formData);
  };

  const handleChange = (field: keyof FormData, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-2xl">Gerador de Planos de Aula com IA</CardTitle>
        <CardDescription>
          Preencha as informações abaixo para gerar um plano de aula personalizado alinhado à BNCC
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Tema da Aula *</Label>
            <Input
              id="title"
              placeholder="Ex: Frações e suas representações"
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="subject">Disciplina *</Label>
              <Select value={formData.subject} onValueChange={(value) => handleChange('subject', value)} required>
                <SelectTrigger id="subject">
                  <SelectValue placeholder="Selecione a disciplina" />
                </SelectTrigger>
                <SelectContent>
                  {SUBJECTS.map((subject) => (
                    <SelectItem key={subject} value={subject}>
                      {subject}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="grade_level">Ano/Série *</Label>
              <Select value={formData.grade_level} onValueChange={(value) => handleChange('grade_level', value)} required>
                <SelectTrigger id="grade_level">
                  <SelectValue placeholder="Selecione o ano" />
                </SelectTrigger>
                <SelectContent>
                  {GRADE_LEVELS.map((grade) => (
                    <SelectItem key={grade} value={grade}>
                      {grade}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="duration">Duração da Aula *</Label>
              <Input
                id="duration"
                placeholder="Ex: 50 minutos"
                value={formData.duration}
                onChange={(e) => handleChange('duration', e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="student_count">Número de Alunos *</Label>
              <Input
                id="student_count"
                type="number"
                min="1"
                max="100"
                value={formData.student_count}
                onChange={(e) => handleChange('student_count', parseInt(e.target.value))}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="learning_goals">Objetivos de Aprendizagem *</Label>
            <Textarea
              id="learning_goals"
              placeholder="Descreva o que os alunos devem aprender ao final da aula"
              value={formData.learning_goals}
              onChange={(e) => handleChange('learning_goals', e.target.value)}
              rows={3}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="prerequisites">Conhecimentos Prévios</Label>
            <Textarea
              id="prerequisites"
              placeholder="Conhecimentos que os alunos já devem ter (opcional)"
              value={formData.prerequisites}
              onChange={(e) => handleChange('prerequisites', e.target.value)}
              rows={2}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="special_needs">Necessidades Especiais</Label>
            <Textarea
              id="special_needs"
              placeholder="Adaptações ou considerações especiais (opcional)"
              value={formData.special_needs}
              onChange={(e) => handleChange('special_needs', e.target.value)}
              rows={2}
            />
          </div>

          <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Gerando Plano de Aula...
              </>
            ) : (
              'Gerar Plano de Aula'
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
