import { useMemo, useState } from 'react';
import { FormularioTransaccion } from './components/FormularioTransaccion';
import { ListaTransacciones } from './components/ListaTransacciones';
import { ResumenFinanciero } from './components/ResumenFinanciero';
import { useTransacciones } from './hooks/useTransacciones';
import type { FiltroTransaccion, Transaccion } from './types';
import { filtrarPorTipo } from './utils/finanzas';

const filtros: Array<{ valor: FiltroTransaccion; etiqueta: string }> = [
  { valor: 'todas', etiqueta: 'Todas' },
  { valor: 'ingreso', etiqueta: 'Ingresos' },
  { valor: 'gasto', etiqueta: 'Gastos' },
];

function App() {
  const { transacciones, resumen, guardarTransaccion, eliminarTransaccion } = useTransacciones();
  const [filtro, setFiltro] = useState<FiltroTransaccion>('todas');
  const [transaccionEditando, setTransaccionEditando] = useState<Transaccion | null>(null);

  const transaccionesFiltradas = useMemo(() => filtrarPorTipo(transacciones, filtro), [transacciones, filtro]);

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#dce9e5_0%,#eef3f1_320px,#f8fafc_100%)] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-6">
        <header className="overflow-hidden rounded-xl bg-[#10231f] p-6 text-white shadow-xl shadow-emerald-950/10 ring-1 ring-white/10 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase text-emerald-200">Finanzas personales</p>
              <h1 className="mt-3 text-3xl font-bold sm:text-4xl">Gestor de Finanzas Personales</h1>
              <p className="mt-3 text-base text-emerald-50/80">
                Registra tus ingresos y gastos diarios para conocer tu balance real en todo momento.
              </p>
            </div>
            <div className="rounded-xl bg-white/10 p-4 ring-1 ring-white/15">
              <p className="text-sm font-medium text-emerald-100">Movimientos registrados</p>
              <p className="mt-1 text-3xl font-bold">{transacciones.length}</p>
            </div>
          </div>
        </header>

        <ResumenFinanciero resumen={resumen} />

        <div className="grid gap-6 lg:grid-cols-[minmax(320px,420px)_1fr] lg:items-start">
          <FormularioTransaccion
            transaccionEditando={transaccionEditando}
            onGuardar={(transaccion, idExistente) => {
              guardarTransaccion(transaccion, idExistente);
              setTransaccionEditando(null);
            }}
            onCancelarEdicion={() => setTransaccionEditando(null)}
          />

          <section className="grid gap-4">
            <div className="flex flex-col gap-3 rounded-xl bg-white/80 p-4 shadow-sm ring-1 ring-slate-200/80 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">Historial</p>
                <h2 className="text-xl font-bold text-slate-950">Transacciones</h2>
              </div>
              <div className="flex rounded-xl bg-slate-100 p-1 ring-1 ring-slate-200">
                {filtros.map((opcion) => (
                  <button
                    key={opcion.valor}
                    type="button"
                    onClick={() => setFiltro(opcion.valor)}
                    className={`rounded-lg px-4 py-2 text-sm font-bold transition ${
                      filtro === opcion.valor
                        ? 'bg-white text-emerald-800 shadow-sm'
                        : 'text-slate-600 hover:bg-white/60 hover:text-slate-950'
                    }`}
                  >
                    {opcion.etiqueta}
                  </button>
                ))}
              </div>
            </div>

            <ListaTransacciones
              transacciones={transaccionesFiltradas}
              onEditar={setTransaccionEditando}
              onEliminar={(id) => {
                eliminarTransaccion(id);
                if (transaccionEditando?.id === id) {
                  setTransaccionEditando(null);
                }
              }}
            />
          </section>
        </div>
      </div>
    </main>
  );
}

export default App;
