import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useHistory } from '../api/hooks';
import { format } from '../utils/money';
import { Card } from '../ui/Card';
import { Alert } from '../ui/Alert';

/** Mês atual no formato AAAA-MM (usa a data local, não UTC). */
function currentMonth(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

function shiftMonth(month: string, delta: number): string {
  const [year, m] = month.split('-').map(Number);
  const d = new Date(year, m - 1 + delta, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

/** US07: ver as movimentações de um mês específico. */
export function HistoryPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initial = /^\d{4}-\d{2}$/.test(searchParams.get('mes') ?? '') ? searchParams.get('mes')! : currentMonth();
  const [month, setMonth] = useState(initial > currentMonth() ? currentMonth() : initial);

  const { data, isLoading, isError } = useHistory(month);
  const now = currentMonth();
  const isCurrent = month >= now;

  const monthName = new Date(`${month}-01T12:00:00`).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
  const title = monthName.charAt(0).toUpperCase() + monthName.slice(1);

  return (
    <div className="flex-1 flex flex-col">
      <header className="header-with-back p-5 border-b border-gray-100 bg-white sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="back-button" aria-label="Voltar">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="flex-1">
          <span className="mes text-sm text-gray-500 block">Histórico</span>
          <h1 className="text-xl font-heading font-bold">{title}</h1>
        </div>
      </header>

      <main className="page-container">
        <nav className="tabs" aria-label="Navegar entre meses">
          <button className="tab tab-inactive" onClick={() => setMonth(shiftMonth(month, -1))}>
            ← Mês anterior
          </button>
          <button
            className="tab tab-inactive"
            onClick={() => setMonth(shiftMonth(month, 1))}
            disabled={isCurrent}
            aria-disabled={isCurrent}
          >
            Próximo mês →
          </button>
        </nav>

        <div>
          <label htmlFor="mes" className="label">Ir para o mês</label>
          <input
            id="mes"
            type="month"
            className="input"
            value={month}
            max={now}
            onChange={(e) => {
              const v = e.target.value;
              if (/^\d{4}-\d{2}$/.test(v)) setMonth(v > now ? now : v);
            }}
          />
        </div>

        {isError && <Alert message="Não foi possível carregar o histórico." type="error" />}

        {data && (
          <>
            <div className="tabela data-table">
              <div className="data-table-row">
                <dt className="data-table-cell">Entradas do período</dt>
                <dd className="data-table-cell text-right amount-positive font-bold">{format(data.entradas)}</dd>
              </div>
              <div className="data-table-row">
                <dt className="data-table-cell">Saídas do período</dt>
                <dd className="data-table-cell text-right amount-negative font-bold">{format(data.saidas)}</dd>
              </div>
              <div className="data-table-row bg-gray-50">
                <dt className="data-table-cell data-table-total">Saldo do período</dt>
                <dd className="data-table-cell text-right data-table-total">{format(data.saldo)}</dd>
              </div>
            </div>

            <Card padding="none">
              {data.items.length > 0 ? (
                <ul className="lista divide-y divide-gray-100">
                  {data.items.map((m) => (
                    <li key={m.id} className="list-item">
                      <div className="list-item-content">
                        <span className="titulo-item">{m.description}</span>
                        <span className="detalhe">
                          {m.type === 'NEGOCIO' ? 'Negócio' : 'Pessoal'} · {m.category} ·{' '}
                          {new Date(`${m.date}T12:00:00`).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}
                        </span>
                      </div>
                      <b className={`list-item-amount ${m.nature === 'ENTRADA' ? 'amount-positive' : 'amount-negative'}`}>
                        {m.nature === 'ENTRADA' ? '+ ' : '− '}{format(m.amountCents)}
                      </b>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="empty-state">
                  <p>Nenhuma movimentação neste mês.</p>
                </div>
              )}
            </Card>
          </>
        )}

        {isLoading && !data && <p className="text-center text-gray-500">Carregando…</p>}

        <Link to="/resumo" className="btn-link text-center block mt-2">Voltar ao resumo</Link>
      </main>
    </div>
  );
}
