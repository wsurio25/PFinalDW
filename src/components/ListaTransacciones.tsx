import type { Transaccion } from '../types';
import { TarjetaTransaccion } from './TarjetaTransaccion';

interface ListaTransaccionesProps {
  transacciones: Transaccion[];
  onEditar: (transaccion: Transaccion) => void;
  onEliminar: (id: number) => void;
}

export function ListaTransacciones({ transacciones, onEditar, onEliminar }: ListaTransaccionesProps) {
  if (transacciones.length === 0) {
    return (
      <section className="rounded-xl border border-dashed border-slate-300 bg-white/70 p-10 text-center shadow-sm">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-50 text-xl font-bold text-emerald-700">
          $
        </div>
        <h2 className="mt-4 text-lg font-bold text-slate-950">Aun no tienes transacciones</h2>
        <p className="mt-2 text-sm text-slate-500">Registra tu primer ingreso o gasto para ver tu balance.</p>
      </section>
    );
  }

  return (
    <section className="grid gap-4">
      {transacciones.map((transaccion) => (
        <TarjetaTransaccion
          key={transaccion.id}
          transaccion={transaccion}
          onEditar={onEditar}
          onEliminar={onEliminar}
        />
      ))}
    </section>
  );
}
