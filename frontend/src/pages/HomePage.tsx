import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Plus, Target } from 'lucide-react';
import { useRecentMovements, useMonthSummary } from '../api/hooks';
import { format, formatInteger } from '../utils/money';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Logo } from '../ui/Logo';
import { Alert } from '../ui/Alert';
import type { MovementType } from '../api/types';

export function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [error, setError] = useState<string | null>(null);

  const aba = (searchParams.get('aba') as MovementType) || 'NEGOCIO';
  const isNegocio = aba === 'NEGOCIO';

  const { data: summary } = useMonthSummary();
  const { data: recentMovements } = useRecentMovements(aba);

  const destaque = isNegocio ? summary?.lucroReal ?? 0 : summary?.saldoPessoal ?? 0;
  const entradas = isNegocio ? summary?.entradasNegocio ?? 0 : summary?.entradasPessoal ?? 0;
  const saidas = isNegocio ? summary?.saidasNegocio ?? 0 : summary?.saidasPessoal ?? 0;

  return (
    <div className="flex-1 flex flex-col bg-gray-50">
      <header className="sticky top-0 z-10 bg-white border-b border-gray-100 px-5 py-4 shadow-sm">
        <div className="max-w-[430px] mx-auto flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500 font-medium">
              {new Date().toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
            </p>
            <h1 className="text-2xl font-heading font-bold text-dark-900 mt-0.5">Seu caixa</h1>
          </div>
          <Logo />
        </div>
      </header>

      <main className="flex-1 max-w-[430px] mx-auto w-full px-5 py-5 pb-28 flex flex-col gap-5">
        {error && <Alert message={error} onDismiss={() => setError(null)} />}

        <nav className="tabs" aria-label="Tipo de caixa" role="tablist">
          <button
            role="tab"
            onClick={() => setSearchParams({ aba: 'NEGOCIO' })}
            className={`tab ${isNegocio ? 'tab-active' : 'tab-inactive'}`}
            aria-selected={isNegocio}
            aria-controls="negocio-panel"
            id="negocio-tab"
          >
            Negócio
          </button>
          <button
            role="tab"
            onClick={() => setSearchParams({ aba: 'PESSOAL' })}
            className={`tab ${!isNegocio ? 'tab-active' : 'tab-inactive'}`}
            aria-selected={!isNegocio}
            aria-controls="pessoal-panel"
            id="pessoal-tab"
          >
            Pessoal
          </button>
        </nav>

        <Card variant="dark" padding="lg" className="summary-card">
          <p className="text-sm text-gray-300 font-medium">
            {isNegocio ? 'Sobrou de verdade este mês' : 'Saldo pessoal do mês'}
          </p>
          <p className="text-4xl font-heading font-bold text-white leading-tight">{format(destaque)}</p>
          <div className="grid grid-cols-2 gap-3 mt-3">
            <div className="bg-white/10 rounded-xl p-3 flex flex-col gap-0.5">
              <span className="text-xs text-gray-400">Entradas</span>
              <span className="text-lg font-bold text-primary-400">{formatInteger(entradas)}</span>
            </div>
            <div className="bg-white/10 rounded-xl p-3 flex flex-col gap-0.5">
              <span className="text-xs text-gray-400">Saídas</span>
              <span className="text-lg font-bold text-red-400">{formatInteger(saidas)}</span>
            </div>
          </div>
        </Card>

        <div className="flex items-center justify-between">
          <h2 className="text-lg font-heading font-bold text-dark-900">Últimas movimentações</h2>
          <div className="flex gap-3">
            <Link to="/historico" className="btn-link text-sm font-medium">Histórico</Link>
            <Link to="/resumo" className="btn-link text-sm font-medium">Ver resumo</Link>
          </div>
        </div>

        <Card padding="none" className="bg-white rounded-2xl border border-gray-200 shadow-sm">
          {recentMovements && recentMovements.length > 0 ? (
            <ul className="divide-y divide-gray-100">
              {recentMovements.map((movement) => (
                <li key={movement.id} className="flex items-center gap-3 px-4 py-3.5 border-b border-gray-100 last:border-0">
                  <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                    <p className="font-medium text-dark-900 truncate">{movement.description}</p>
                    <p className="text-xs text-gray-500">
                      {movement.type === 'NEGOCIO' ? 'Negócio' : 'Pessoal'} ·{' '}
                      {new Date(movement.date).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}
                    </p>
                  </div>
                  <span className={`font-bold text-lg ${movement.nature === 'ENTRADA' ? 'text-primary-500' : 'text-red-500'}`}>
                    {movement.nature === 'ENTRADA' ? '+ ' : '− '}{format(movement.amountCents)}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="p-8 text-center bg-white border border-gray-200 rounded-2xl text-gray-500">
              <p>Nenhuma movimentação ainda. Registre a primeira.</p>
            </div>
          )}
        </Card>

        <Link to="/registrar" className="block">
          <Button variant="success" size="lg" className="w-full" icon={<Plus className="w-5 h-5 mr-2" />}>
            + Registrar movimentação
          </Button>
        </Link>

        <Link to="/metas" className="block">
          <Button variant="brand" size="lg" className="w-full" icon={<Target className="w-5 h-5 mr-2" />}>
            🎯 Ver minhas metas
          </Button>
        </Link>
      </main>
    </div>
  );
}