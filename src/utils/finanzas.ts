import type { FiltroTransaccion, Resumen, TipoTransaccion, Transaccion } from '../types';

export const CLAVE_STORAGE = 'Gestor de Finanzas Personales-transacciones';

export const categoriasPorTipo: Record<TipoTransaccion, string[]> = {
  ingreso: ['Salario', 'Freelance', 'Otros ingresos'],
  gasto: ['Alimentacion', 'Transporte', 'Salud', 'Entretenimiento', 'Servicios', 'Otros'],
};

export function calcularResumen(transacciones: Transaccion[]): Resumen {
  return transacciones.reduce<Resumen>(
    (resumen, transaccion) => {
      if (transaccion.tipo === 'ingreso') {
        return {
          ...resumen,
          totalIngresos: resumen.totalIngresos + transaccion.monto,
          balance: resumen.balance + transaccion.monto,
        };
      }

      return {
        ...resumen,
        totalGastos: resumen.totalGastos + transaccion.monto,
        balance: resumen.balance - transaccion.monto,
      };
    },
    { totalIngresos: 0, totalGastos: 0, balance: 0 },
  );
}

export function filtrarPorTipo(transacciones: Transaccion[], filtro: FiltroTransaccion): Transaccion[] {
  if (filtro === 'todas') {
    return transacciones;
  }

  return transacciones.filter((transaccion) => transaccion.tipo === filtro);
}

export function ordenarPorFechaDescendente(transacciones: Transaccion[]): Transaccion[] {
  return [...transacciones].sort((a, b) => {
    const comparacionFecha = b.fecha.localeCompare(a.fecha);
    return comparacionFecha !== 0 ? comparacionFecha : b.id - a.id;
  });
}

export function formatearMoneda(monto: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(monto);
}

export function obtenerFechaActual(): string {
  return new Date().toISOString().slice(0, 10);
}
