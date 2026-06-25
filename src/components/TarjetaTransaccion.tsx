import type { Transaccion } from '../types';
import { formatearMoneda } from '../utils/finanzas';

interface TarjetaTransaccionProps {
  transaccion: Transaccion;
  onEditar: (transaccion: Transaccion) => void;
  onEliminar: (id: number) => void;
}

export function TarjetaTransaccion({ transaccion, onEditar, onEliminar }: TarjetaTransaccionProps) {
  const esIngreso = transaccion.tipo === 'ingreso';

  function confirmarEliminacion() {
    if (window.confirm('Deseas eliminar esta transaccion?')) {
      onEliminar(transaccion.id);
    }
  }

  return (
    <article className="rounded-xl bg-white p-5 shadow-sm shadow-slate-950/5 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex gap-4">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-lg font-bold ${
              esIngreso ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
            }`}
          >
            {esIngreso ? '+' : '-'}
          </div>

          <div>
            <p className="text-base font-bold text-slate-950">{transaccion.descripcion}</p>
            <p className="mt-1 text-sm font-medium text-slate-500">
              {transaccion.categoria} - {transaccion.fecha}
            </p>
            <span
              className={`mt-3 inline-flex rounded-full px-3 py-1 text-xs font-bold ${
                esIngreso ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
              }`}
            >
              {esIngreso ? 'Ingreso' : 'Gasto'}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:items-end">
          <p className={`text-xl font-bold ${esIngreso ? 'text-emerald-700' : 'text-rose-700'}`}>
            {esIngreso ? '+' : '-'}
            {formatearMoneda(transaccion.monto)}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => onEditar(transaccion)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Editar
            </button>
            <button
              type="button"
              onClick={confirmarEliminacion}
              className="rounded-lg border border-rose-200 px-3 py-2 text-sm font-medium text-rose-700 transition hover:bg-rose-50"
            >
              Eliminar
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
