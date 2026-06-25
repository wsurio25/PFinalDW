import type { Resumen } from '../types';
import { formatearMoneda } from '../utils/finanzas';

interface ResumenFinancieroProps {
  resumen: Resumen;
}

export function ResumenFinanciero({ resumen }: ResumenFinancieroProps) {
  const balancePositivo = resumen.balance >= 0;

  return (
    <section className="grid gap-4 sm:grid-cols-3">
      <article className="rounded-xl bg-white p-6 shadow-sm shadow-emerald-950/5 ring-1 ring-emerald-100">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-lg font-bold text-emerald-700">
          +
        </div>
        <p className="mt-4 text-sm font-medium text-slate-500">Total de ingresos</p>
        <p className="mt-2 text-2xl font-bold text-emerald-700">{formatearMoneda(resumen.totalIngresos)}</p>
      </article>
      <article className="rounded-xl bg-white p-6 shadow-sm shadow-rose-950/5 ring-1 ring-rose-100">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-rose-50 text-lg font-bold text-rose-700">
          -
        </div>
        <p className="mt-4 text-sm font-medium text-slate-500">Total de gastos</p>
        <p className="mt-2 text-2xl font-bold text-rose-700">{formatearMoneda(resumen.totalGastos)}</p>
      </article>
      <article className="rounded-xl bg-white p-6 shadow-sm shadow-slate-950/5 ring-1 ring-slate-200">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-lg text-lg font-bold ${
            balancePositivo ? 'bg-teal-50 text-teal-700' : 'bg-amber-50 text-amber-700'
          }`}
        >
          =
        </div>
        <p className="mt-4 text-sm font-medium text-slate-500">Balance actual</p>
        <p className={`mt-2 text-2xl font-bold ${balancePositivo ? 'text-teal-700' : 'text-rose-700'}`}>
          {formatearMoneda(resumen.balance)}
        </p>
        <p className={`mt-2 text-sm font-medium ${balancePositivo ? 'text-teal-700' : 'text-rose-700'}`}>
          {balancePositivo ? 'Tus finanzas van en positivo.' : 'Atencion: tus gastos superan tus ingresos.'}
        </p>
      </article>
    </section>
  );
}
