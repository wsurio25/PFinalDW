import { useEffect, useMemo, useState } from 'react';
import type { Transaccion } from '../types';
import { calcularResumen, CLAVE_STORAGE, ordenarPorFechaDescendente } from '../utils/finanzas';

function leerTransaccionesGuardadas(): Transaccion[] {
  const valorGuardado = window.localStorage.getItem(CLAVE_STORAGE);

  if (!valorGuardado) {
    return [];
  }

  try {
    const transacciones = JSON.parse(valorGuardado) as Transaccion[];
    return Array.isArray(transacciones) ? transacciones : [];
  } catch {
    return [];
  }
}

export function useTransacciones() {
  const [transacciones, setTransacciones] = useState<Transaccion[]>(leerTransaccionesGuardadas);

  useEffect(() => {
    window.localStorage.setItem(CLAVE_STORAGE, JSON.stringify(transacciones));
  }, [transacciones]);

  const transaccionesOrdenadas = useMemo(() => ordenarPorFechaDescendente(transacciones), [transacciones]);
  const resumen = useMemo(() => calcularResumen(transacciones), [transacciones]);

  function guardarTransaccion(transaccion: Omit<Transaccion, 'id'>, idExistente?: number) {
    setTransacciones((actuales) => {
      if (idExistente) {
        return actuales.map((actual) => (actual.id === idExistente ? { ...transaccion, id: idExistente } : actual));
      }

      return [{ ...transaccion, id: Date.now() }, ...actuales];
    });
  }

  function eliminarTransaccion(id: number) {
    setTransacciones((actuales) => actuales.filter((transaccion) => transaccion.id !== id));
  }

  return {
    transacciones: transaccionesOrdenadas,
    resumen,
    guardarTransaccion,
    eliminarTransaccion,
  };
}
