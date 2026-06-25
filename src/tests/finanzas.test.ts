import type { Transaccion } from '../types';
import { calcularResumen, filtrarPorTipo } from '../utils/finanzas';

const transacciones: Transaccion[] = [
  { id: 1, tipo: 'ingreso', categoria: 'Salario', descripcion: 'Pago mensual', monto: 1200, fecha: '2026-06-20' },
  { id: 2, tipo: 'gasto', categoria: 'Transporte', descripcion: 'Bus', monto: 25, fecha: '2026-06-21' },
  { id: 3, tipo: 'gasto', categoria: 'Servicios', descripcion: 'Internet', monto: 45, fecha: '2026-06-22' },
];

describe('calcularResumen', () => {
  it('calcula ingresos, gastos y balance con transacciones mixtas', () => {
    const resumen = calcularResumen(transacciones);

    expect(resumen).toEqual({ totalIngresos: 1200, totalGastos: 70, balance: 1130 });
  });

  it('devuelve ceros cuando no hay transacciones', () => {
    const resumen = calcularResumen([]);

    expect(resumen).toEqual({ totalIngresos: 0, totalGastos: 0, balance: 0 });
  });

  it('calcula balance negativo cuando los gastos son mayores', () => {
    const resumen = calcularResumen([
      { id: 4, tipo: 'ingreso', categoria: 'Freelance', descripcion: 'Diseno', monto: 50, fecha: '2026-06-10' },
      { id: 5, tipo: 'gasto', categoria: 'Salud', descripcion: 'Medicina', monto: 80, fecha: '2026-06-11' },
    ]);

    expect(resumen.balance).toBe(-30);
  });
});

describe('filtrarPorTipo', () => {
  it('devuelve solo los ingresos cuando el filtro es ingreso', () => {
    const resultado = filtrarPorTipo(transacciones, 'ingreso');

    expect(resultado).toHaveLength(1);
    expect(resultado[0].tipo).toBe('ingreso');
  });

  it('devuelve todas las transacciones cuando el filtro es todas', () => {
    const resultado = filtrarPorTipo(transacciones, 'todas');

    expect(resultado).toHaveLength(3);
  });
});
