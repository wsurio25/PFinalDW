import { useEffect, useState } from 'react';
import type { DatosFormularioTransaccion, Transaccion } from '../types';
import { categoriasPorTipo, obtenerFechaActual } from '../utils/finanzas';

interface FormularioTransaccionProps {
  transaccionEditando?: Transaccion | null;
  onGuardar: (transaccion: Omit<Transaccion, 'id'>, idExistente?: number) => void;
  onCancelarEdicion: () => void;
}

const estadoInicial: DatosFormularioTransaccion = {
  tipo: 'gasto',
  categoria: categoriasPorTipo.gasto[0],
  descripcion: '',
  monto: '',
  fecha: obtenerFechaActual(),
};

export function FormularioTransaccion({
  transaccionEditando,
  onGuardar,
  onCancelarEdicion,
}: FormularioTransaccionProps) {
  const [formulario, setFormulario] = useState<DatosFormularioTransaccion>(estadoInicial);
  const [error, setError] = useState('');

  useEffect(() => {
    if (transaccionEditando) {
      setFormulario({
        tipo: transaccionEditando.tipo,
        categoria: transaccionEditando.categoria,
        descripcion: transaccionEditando.descripcion,
        monto: String(transaccionEditando.monto),
        fecha: transaccionEditando.fecha,
      });
    }
  }, [transaccionEditando]);

  function actualizarCampo(campo: keyof DatosFormularioTransaccion, valor: string) {
    if (campo === 'tipo') {
      const tipo = valor as DatosFormularioTransaccion['tipo'];
      setFormulario((actual) => ({ ...actual, tipo, categoria: categoriasPorTipo[tipo][0] }));
      return;
    }

    setFormulario((actual) => ({ ...actual, [campo]: valor }));
  }

  function limpiarFormulario() {
    setFormulario({ ...estadoInicial, fecha: obtenerFechaActual() });
    setError('');
  }

  function enviarFormulario(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    const descripcion = formulario.descripcion.trim();
    const monto = Number(formulario.monto);

    if (descripcion.length < 1 || descripcion.length > 100) {
      setError('La descripcion debe tener entre 1 y 100 caracteres.');
      return;
    }

    if (!Number.isFinite(monto) || monto <= 0) {
      setError('El monto debe ser mayor que cero.');
      return;
    }

    onGuardar(
      {
        tipo: formulario.tipo,
        categoria: formulario.categoria,
        descripcion,
        monto,
        fecha: formulario.fecha,
      },
      transaccionEditando?.id,
    );

    limpiarFormulario();
  }

  return (
    <form
      noValidate
      onSubmit={enviarFormulario}
      className="rounded-xl bg-white p-6 shadow-lg shadow-slate-950/5 ring-1 ring-slate-200"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-emerald-700">Registro</p>
          <h2 className="text-xl font-bold text-slate-950">
            {transaccionEditando ? 'Editar transaccion' : 'Nueva transaccion'}
          </h2>
        </div>
        {transaccionEditando && (
          <button
            type="button"
            onClick={() => {
              limpiarFormulario();
              onCancelarEdicion();
            }}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Cancelar edicion
          </button>
        )}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Tipo
          <select
            value={formulario.tipo}
            onChange={(evento) => actualizarCampo('tipo', evento.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
          >
            <option value="ingreso">Ingreso</option>
            <option value="gasto">Gasto</option>
          </select>
        </label>

        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Categoria
          <select
            value={formulario.categoria}
            onChange={(evento) => actualizarCampo('categoria', evento.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
          >
            {categoriasPorTipo[formulario.tipo].map((categoria) => (
              <option key={categoria} value={categoria}>
                {categoria}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-2 text-sm font-medium text-slate-700 md:col-span-2">
          Descripcion
          <input
            value={formulario.descripcion}
            onChange={(evento) => actualizarCampo('descripcion', evento.target.value)}
            maxLength={100}
            className="rounded-lg border border-slate-300 px-3 py-2 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
            placeholder="Ej. Compra de mercado"
          />
        </label>

        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Monto
          <input
            type="number"
            min="0.01"
            step="0.01"
            value={formulario.monto}
            onChange={(evento) => actualizarCampo('monto', evento.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
            placeholder="0.00"
          />
        </label>

        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Fecha
          <input
            type="date"
            value={formulario.fecha}
            onChange={(evento) => actualizarCampo('fecha', evento.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
          />
        </label>
      </div>

      {error && <p className="mt-4 rounded-lg bg-rose-50 p-3 text-sm font-medium text-rose-700">{error}</p>}

      <button
        type="submit"
        className="mt-6 w-full rounded-lg bg-emerald-700 px-5 py-3 font-bold text-white shadow-lg shadow-emerald-900/15 transition hover:bg-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-200"
      >
        {transaccionEditando ? 'Guardar cambios' : 'Agregar transaccion'}
      </button>
    </form>
  );
}
