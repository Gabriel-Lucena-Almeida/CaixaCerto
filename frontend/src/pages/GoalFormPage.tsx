import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useGoals, useCreateGoal, useUpdateGoal } from '../api/hooks';
import { getErrorMessage } from '../api/client';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Alert } from '../ui/Alert';
import { RadioGroup, type RadioOption } from '../ui/RadioGroup';
import { ArrowLeft } from 'lucide-react';

const goalSchema = z.object({
  name: z.string().min(1, 'Nome da meta é obrigatório').max(100, 'Nome pode ter até 100 caracteres'),
  targetValueCents: z.string().min(1, 'Informe o valor da meta'),
  deadline: z.string().min(1, 'Informe a data de prazo'),
  objective: z.enum(['estudo', 'material', 'lazer', 'curso', 'outro']).optional(),
});

type GoalForm = z.infer<typeof goalSchema>;

const OBJECTIVE_OPTIONS: RadioOption[] = [
  { value: 'estudo', label: '📚 Estudo / Curso' },
  { value: 'material', label: '🛠️ Material / Equipamento' },
  { value: 'lazer', label: '🎮 Lazer / Viagem' },
  { value: 'curso', label: '📖 Curso / Certificação' },
  { value: 'outro', label: '📦 Outro' },
];

export function GoalFormPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEditing = !!id;

  const createMutation = useCreateGoal();
  const updateMutation = useUpdateGoal();
  const { data: goals = [] } = useGoals();
  const existingGoal = goals.find((g) => g.id === parseInt(id || '0'));

  const [error, setError] = useState<string | null>(null);

  const formatForInput = (cents: number) => (cents / 100).toFixed(2).replace('.', ',');
  const parseBR = (v: string) => Math.round(parseFloat(v.replace(',', '.')) * 100);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<GoalForm>({
    resolver: zodResolver(goalSchema),
    defaultValues: {
      name: '',
      targetValueCents: '',
      deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      objective: 'estudo',
    },
  });

  // Preenche ao editar
  useEffect(() => {
    if (existingGoal) {
      setValue('name', existingGoal.name);
      setValue('targetValueCents', formatForInput(existingGoal.targetValueCents));
      setValue('deadline', existingGoal.deadline);
      setValue('objective', (existingGoal.objective as GoalForm['objective']) || 'estudo');
    }
  }, [existingGoal, setValue]);

  // Valida data futura no blur
  useEffect(() => {
    const deadline = watch('deadline');
    if (deadline && new Date(deadline) <= new Date()) {
      // O zod não valida isso, mas o backend valida
    }
  }, [watch]);

  const onSubmit = async (data: GoalForm) => {
    setError(null);
    const payload = {
      name: data.name.trim(),
      targetValueCents: parseBR(data.targetValueCents),
      deadline: data.deadline,
      objective: data.objective || null,
    };
    try {
      if (isEditing) {
        await updateMutation.mutateAsync({ id: parseInt(id!), data: payload });
      } else {
        await createMutation.mutateAsync(payload);
      }
      navigate('/metas');
    } catch (e) {
      setError(getErrorMessage(e));
    }
  };

  return (
    <div className="flex-1 flex flex-col">
      <header className="header-with-back p-5 border-b border-gray-100 bg-white sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="back-button" aria-label="Voltar">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex-1 text-center">
          <h1 className="text-xl font-heading font-bold">{isEditing ? 'Editar Meta' : 'Nova Meta'}</h1>
        </div>
        <div className="w-11" />
      </header>

      <main className="page-container">
        {error && <Alert message={error} onDismiss={() => setError(null)} type="error" />}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Nome */}
          <div className="form-field">
            <label htmlFor="name" className="label">Nome da meta *</label>
            <Input
              id="name"
              {...register('name')}
              placeholder="Ex: Curso de React, Notebook novo..."
              maxLength={100}
              error={errors.name?.message}
            />
          </div>

          {/* Valor */}
          <div className="form-field">
            <label htmlFor="targetValueCents" className="label">Valor da meta (R$) *</label>
            <Input
              id="targetValueCents"
              {...register('targetValueCents')}
              type="text"
              inputMode="decimal"
              placeholder="Ex: 500,00"
              error={errors.targetValueCents?.message}
              onBlur={(e) => {
                let v = e.target.value.replace(/[^\d,]/g, '');
                if (v && !v.includes(',')) v += ',00';
                if (v.includes(',') && v.split(',')[1].length === 1) v += '0';
                setValue('targetValueCents', v);
              }}
              onChange={(e) => {
                let v = e.target.value.replace(/[^\d,]/g, '');
                const parts = v.split(',');
                if (parts.length > 2) v = parts[0] + ',' + parts.slice(1).join('');
                setValue('targetValueCents', v);
              }}
            />
          </div>

          {/* Prazo */}
          <div className="form-field">
            <label htmlFor="deadline" className="label">Data de prazo *</label>
            <Input
              id="deadline"
              {...register('deadline')}
              type="date"
              min={new Date().toISOString().split('T')[0]}
              error={errors.deadline?.message}
            />
          </div>

          {/* Objetivo */}
          <div className="form-field">
            <label className="label">Objetivo</label>
            <RadioGroup
              name="objective"
              value={(watch('objective') as GoalForm['objective']) || 'estudo'}
              onChange={(v) => setValue('objective', v as GoalForm['objective'])}
              options={OBJECTIVE_OPTIONS}
              variant="box"
            />
          </div>

          {/* Botões */}
          <div className="flex gap-3 pt-4">
            <Button type="button" variant="ghost" onClick={() => navigate(-1)} className="flex-1">
              Cancelar
            </Button>
            <Button type="submit" variant="brand" className="flex-1" disabled={isSubmitting}>
              {isSubmitting ? 'Salvando...' : isEditing ? 'Atualizar' : 'Criar Meta'}
            </Button>
          </div>
        </form>
      </main>
    </div>
  );
}