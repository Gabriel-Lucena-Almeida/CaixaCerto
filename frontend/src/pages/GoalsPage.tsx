import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useGoals, useDeleteGoal, useContributeGoal } from '../api/hooks';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Alert } from '../ui/Alert';
import { format } from '../utils/money';
import { Plus, Trash2, Edit, Target, Calendar, DollarSign, ArrowLeft } from 'lucide-react';

export function GoalsPage() {
  const { data: goals = [], isLoading, refetch } = useGoals();
  const deleteMutation = useDeleteGoal();
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const handleDelete = async (id: number) => {
    if (!window.confirm('Tem certeza que deseja excluir esta meta?')) return;
    setDeletingId(id);
    try {
      await deleteMutation.mutateAsync(id);
      refetch();
    } catch (e) {
      setError('Erro ao excluir meta. Tente novamente.');
    } finally {
      setDeletingId(null);
    }
  };

  if (isLoading && goals.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-3 border-primary-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col">
      <header className="header-with-back p-5 border-b border-gray-100 bg-white sticky top-0 z-10">
        <Link to="/" className="back-button" aria-label="Voltar">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div className="flex-1 text-center">
          <h1 className="text-xl font-heading font-bold">Minhas Metas</h1>
        </div>
        <Link to="/metas/nova" className="btn-primary">
          <Plus className="w-5 h-5" />
        </Link>
      </header>

      <main className="page-container">
        {error && <Alert message={error} onDismiss={() => setError(null)} type="error" />}

        {goals.length === 0 ? (
          <Card padding="lg" className="flex-1 flex flex-col items-center justify-center text-center">
            <Target className="w-16 h-16 text-slate-300 mb-4" />
            <h2 className="text-lg font-semibold text-slate-700 mb-2">Nenhuma meta criada</h2>
            <p className="text-sm text-slate-500 mb-6 max-w-xs">
              Crie sua primeira meta para acompanhar seus objetivos financeiros.
            </p>
            <Link to="/metas/nova" className="btn-primary">
              <Plus className="w-4 h-4 mr-2" />
              Criar Meta
            </Link>
          </Card>
        ) : (
          <div className="space-y-4">
            {goals.map((goal) => (
              <Card key={goal.id} padding="md" className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <Target className="w-5 h-5 text-brand-600" />
                      <h3 className="font-semibold text-slate-900 truncate">{goal.name}</h3>
                    </div>
                    {goal.objective && (
                      <p className="text-sm text-slate-500 mb-2">
                        {goal.objective === 'estudo' && '📚 Estudo'}
                        {goal.objective === 'material' && '🛠️ Material'}
                        {goal.objective === 'lazer' && '🎮 Lazer'}
                        {goal.objective === 'curso' && '📖 Curso'}
                        {goal.objective === 'outro' && '📦 Outro'}
                      </p>
                    )}
                    <div className="flex items-center gap-4 text-sm text-slate-500 mb-3">
                      <span className="flex items-center gap-1">
                        <DollarSign className="w-4 h-4" />
                        Meta: {format(goal.targetValueCents)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(goal.deadline).toLocaleDateString('pt-BR')}
                      </span>
                    </div>

                    {/* Progress bar */}
                    <div className="mb-3">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-500">Progresso</span>
                        <span className="font-semibold text-brand-600">{`${Math.min(goal.progressPercent, 100)}%`}</span>
                      </div>
                      <div className="progress h-3">
                        <div
                          className="progress-bar"
                          style={{ width: `${Math.min(goal.progressPercent, 100)}%` }}
                        />
                      </div>
                      <p className="text-xs text-slate-500 mt-1 text-right">
                        {format(goal.contributedCents)} de {format(goal.targetValueCents)}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <Link to={`/metas/${goal.id}`} className="btn-ghost text-sm">
                      <Edit className="w-4 h-4 mr-1" />
                      Editar
                    </Link>
                    <button
                      onClick={() => handleDelete(goal.id)}
                      disabled={deleteMutation.isPending || deletingId === goal.id}
                      className="btn-ghost text-sm text-rose-600 hover:bg-rose-50"
                    >
                      <Trash2 className="w-4 h-4 mr-1" />
                      Excluir
                    </button>
                  </div>
                </div>

                {/* Aportar rápido */}
                <div className="pt-3 border-t border-slate-100">
                  <QuickContribute goalId={goal.id} currentProgress={goal.progressPercent} />
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

function QuickContribute({ goalId, currentProgress }: { goalId: number; currentProgress: number }) {
  const contributeMutation = useContributeGoal();
  const [amount, setAmount] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount.trim()) return;
    const cents = Math.round(parseFloat(amount.replace(',', '.')) * 100);
    if (cents <= 0) return;
    if (currentProgress >= 100) {
      setError('Meta já atingida 100%');
      return;
    }
    setError(null);
    try {
      await contributeMutation.mutateAsync({ id: goalId, data: { amountCents: cents } });
      setAmount('');
      window.location.reload(); // simples: recarrega para atualizar lista
    } catch (e) {
      setError('Erro ao aportar. Tente novamente.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2">
      <input
        type="text"
        inputMode="decimal"
        placeholder="Valor do aporte (ex: 50,00)"
        value={amount}
        onChange={(e) => {
          let v = e.target.value.replace(/[^\d,]/g, '');
          const parts = v.split(',');
          if (parts.length > 2) v = parts[0] + ',' + parts.slice(1).join('');
          setAmount(v);
        }}
        onBlur={(e) => {
          // Formata com 2 casas decimais
          let v = e.target.value.replace(/[^\d,]/g, '');
          if (v && !v.includes(',')) v += ',00';
          if (v.includes(',') && v.split(',')[1].length === 1) v += '0';
          setAmount(v);
        }}
        className="input input-icon w-full"
        disabled={contributeMutation.isPending || currentProgress >= 100}
      />
      <span className="input-prefix">R$</span>
      <Button type="submit" variant="brand" size="sm" disabled={contributeMutation.isPending || currentProgress >= 100}>
        {contributeMutation.isPending ? 'Aportando...' : 'Aportar'}
      </Button>
      {error && <span className="text-xs text-rose-600">{error}</span>}
    </form>
  );
}