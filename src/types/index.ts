export type TipoTransaccion = 'ingreso' | 'gasto';

export interface Transaccion {
  id: number;
  tipo: TipoTransaccion;
  categoria: string;
  descripcion: string;
  monto: number;
  fecha: string;
}

export interface Resumen {
  totalIngresos: number;
  totalGastos: number;
  balance: number;
}

export type FiltroTransaccion = 'todas' | TipoTransaccion;

export interface DatosFormularioTransaccion {
  tipo: TipoTransaccion;
  categoria: string;
  descripcion: string;
  monto: string;
  fecha: string;
}
