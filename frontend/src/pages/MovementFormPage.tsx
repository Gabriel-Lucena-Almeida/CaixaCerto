import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useCreateMovement, useUpdateMovement, useMovement, useCategories, useCreateCategory } from '../api/hooks';
import { getErrorMessage } from '../api/client';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Alert } from '../ui/Alert';
import { RadioGroup, type RadioOption } from '../ui/RadioGroup';
import { DEFAULT_CATEGORIES, DEFAULT_CATEGORY } from '../api/types';
import { ArrowLeft } from 'lucide-react';

const movementSchema = z.object({
  nature: z.enum(['ENTRADA', 'SAIDA']),
  type: z.enum(['NEGOCIO', 'PESSOAL']),
  category: z.string().min(1, 'Categoria é obrigatória'),
  value: z.string().min(1, 'Informe o valor'),
  description: z.string().min(1, 'Escreva uma descrição').max(80, 'A descrição pode ter até 80 caracteres'),
  date: z.string().min(1, 'Informe uma data válida'),
  materialCost: z.string().optional(), // US13
});

type MovementForm = z.infer<typeof movementSchema>;

const NATURE_OPTIONS: RadioOption[] = [
  { value: 'SAIDA', label: 'Saída' },
  { value: 'ENTRADA', label: 'Entrada' },
];

const TYPE_OPTIONS: RadioOption[] = [
  { value: 'NEGOCIO', label: 'Negócio' },
  { value: 'PESSOAL', label: 'Pessoal' },
];

export function MovementFormPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEditing = !!id;

  const createMutation = useCreateMovement();
  const updateMutation = useUpdateMovement();
  const { data: existingMovement } = useMovement(id ? parseInt(id) : 0);

  const { data: categories = [...DEFAULT_CATEGORIES] } = useCategories();
  const createCategory = useCreateCategory();

  const [error, setError] = useState<string | null>(null);
  const [showCategories, setShowCategories] = useState(true);
  const [newCategory, setNewCategory] = useState(''); // US06

  const formatForInput = (cents: number) => (cents / 100).toFixed(2).replace('.', ',');

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<MovementForm>({
    resolver: zodResolver(movementSchema),
    defaultValues: {
      nature: 'SAIDA',
      type: 'NEGOCIO',
      category: DEFAULT_CATEGORY,
      value: '',
      description: '',
      date: new Date().toISOString().split('T')[0],
      materialCost: '',
    },
  });

  const nature = watch('nature');
  const type = watch('type');

  // Atualiza categoria quando natureza muda
  useEffect(() => {
    if (nature === 'ENTRADA') {
      setValue('category', 'Receita', { shouldValidate: true });
      setShowCategories(false);
    } else {
      setShowCategories(true);
      // Se categoria atual é "Receita", volta para padrão
      const currentCategory = watch('category');
      if (currentCategory === 'Receita') {
        setValue('category', DEFAULT_CATEGORY, { shouldValidate: true });
      }
    }
  }, [nature, setValue, watch]);

  // Preenche formulário se editando
  useEffect(() => {
    if (isEditing && existingMovement) {
      setValue('nature', existingMovement.nature);
      setValue('type', existingMovement.type);
      setValue('category', existingMovement.category);
      setValue('value', formatForInput(existingMovement.amountCents));
      setValue('description', existingMovement.description);
      setValue('date', existingMovement.date);
      setShowCategories(existingMovement.nature !== 'ENTRADA');
    }
  }, [isEditing, existingMovement, setValue]);

  // US06: cria uma categoria própria e já seleciona
  const handleAddCategory = async () => {
    setError(null);
    try {
      const name = await createCategory.mutateAsync(newCategory);
      setValue('category', name, { shouldValidate: true });
      setNewCategory('');
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const onSubmit = async (data: MovementForm) => {
    setError(null);
    try {
      const payload = {
        nature: data.nature,
        type: data.type,
        category: data.category,
        value: data.value,
        description: data.description,
        date: data.date,
        // US13: só vale para entrada do negócio, ao criar
        materialCost:
          !isEditing && data.nature === 'ENTRADA' && data.type === 'NEGOCIO' && data.materialCost?.trim()
            ? data.materialCost.trim()
            : undefined,
      };

      if (isEditing) {
        await updateMutation.mutateAsync({ id: parseInt(id!), data: payload });
      } else {
        await createMutation.mutateAsync(payload);
      }

      navigate(-1); // Volta para a página anterior
    } catch (err: any) {
      setError(getErrorMessage(err) || 'Erro ao salvar. Tente novamente.');
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-gray-50">
      <header className="sticky top-0 z-10 bg-white border-b border-gray-100 px-5 py-4 shadow-sm">
        <div className="max-w-[430px] mx-auto flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="flex items-center justify-center w-11 h-11 rounded-xl bg-white border border-gray-200 text-dark-900 text-2xl" aria-label="Voltar">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-heading font-bold text-dark-900">{isEditing ? 'Editar movimentação' : 'Nova movimentação'}</h1>
        </div>
      </header>

      <main className="flex-1 max-w-[430px] mx-auto w-full px-5 py-5 pb-28 flex flex-col gap-5">
        {error && <Alert message={error} onDismiss={() => setError(null)} />}

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
          <fieldset className="flex flex-col gap-2">
            <legend className="text-sm font-medium text-dark-700">Entrada ou saída</legend>
            <RadioGroup
              name="natureza"
              value={nature}
              onChange={(v) => setValue('nature', v as 'ENTRADA' | 'SAIDA')}
              options={NATURE_OPTIONS}
              variant="segmented"
              inline
            />
          </fieldset>

          <Input
            {...register('value')}
            label="Valor"
            placeholder="R$ 0,00"
            inputMode="decimal"
            autoComplete="off"
            error={errors.value?.message}
            className="input-lg text-center"
            onChange={(e) => {
              let value = e.target.value.replace(/\D/g, '');
              if (value === '') {
                setValue('value', '', { shouldValidate: true });
                return;
              }
              while (value.length < 3) {
                value = '0' + value;
              }
              const integerPart = value.slice(0, -2);
              const decimalPart = value.slice(-2);
              const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
              const formatted = `${formattedInteger},${decimalPart}`;
              setValue('value', formatted, { shouldValidate: true });
            }}
            onBlur={(e) => {
              const value = e.target.value.replace(/\D/g, '');
              if (value === '' || parseInt(value) === 0) {
                setValue('value', '', { shouldValidate: true });
              }
            }}
          />

          <Input
            {...register('description')}
            label="Descrição"
            placeholder="Ex.: Compra de material"
            autoComplete="off"
            maxLength={80}
            error={errors.description?.message}
          />

          <fieldset className="flex flex-col gap-2">
            <legend className="text-sm font-medium text-dark-700">Essa movimentação é do…</legend>
            <RadioGroup
              name="tipo"
              value={type}
              onChange={(v) => setValue('type', v as 'NEGOCIO' | 'PESSOAL')}
              options={TYPE_OPTIONS}
              variant="box"
            />
          </fieldset>

          <fieldset className={showCategories ? 'flex flex-col gap-2' : 'hidden'}>
            <legend className="text-sm font-medium text-dark-700">Categoria</legend>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <label key={cat} className="chip">
                  <input
                    type="radio"
                    name="categoria"
                    value={cat}
                    checked={watch('category') === cat}
                    onChange={() => setValue('category', cat)}
                    className="absolute inset-0 opacity-0"
                  />
                  <span className="inline-flex items-center h-11 px-4 border border-gray-300 rounded-full bg-white text-gray-500 text-sm transition-all">
                    {cat}
                  </span>
                </label>
              ))}
            </div>

            <div className="mt-3 flex items-end gap-2">
              <Input
                label="Ou crie uma nova categoria"
                placeholder="Ex.: Transporte"
                maxLength={20}
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                autoComplete="off"
              />
              <Button
                type="button"
                variant="outline"
                onClick={handleAddCategory}
                loading={createCategory.isPending}
                disabled={newCategory.trim().length < 2}
              >
                Criar
              </Button>
            </div>
          </fieldset>

          {/* US13: custo do material, só para entrada do negócio */}
          {!isEditing && nature === 'ENTRADA' && type === 'NEGOCIO' && (
            <Input
              {...register('materialCost')}
              label="Custo do material deste atendimento (opcional)"
              placeholder="R$ 0,00"
              inputMode="decimal"
              autoComplete="off"
              helperText="Só para entradas do negócio. O custo é descontado do lucro."
              onChange={(e) => {
                let value = e.target.value.replace(/\D/g, '');
                if (value === '') {
                  setValue('materialCost', '', { shouldValidate: true });
                  return;
                }
                while (value.length < 3) {
                  value = '0' + value;
                }
                const integerPart = value.slice(0, -2);
                const decimalPart = value.slice(-2);
                const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
                const formatted = `${formattedInteger},${decimalPart}`;
                setValue('materialCost', formatted, { shouldValidate: true });
              }}
              onBlur={(e) => {
                const value = e.target.value.replace(/\D/g, '');
                if (value === '' || parseInt(value) === 0) {
                  setValue('materialCost', '', { shouldValidate: true });
                }
              }}
            />
          )}

          <Input
            {...register('date')}
            type="date"
            label="Data"
            max={new Date().toISOString().split('T')[0]}
            error={errors.date?.message}
          />

          <Button type="submit" className="mt-4" size="lg" loading={createMutation.isPending || updateMutation.isPending || isSubmitting}>
            Salvar
          </Button>
        </form>
      </main>
    </div>
  );
}