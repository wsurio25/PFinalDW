import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { vi } from 'vitest';
import { ListaTransacciones } from '../components/ListaTransacciones';
import type { Transaccion } from '../types';

const transacciones: Transaccion[] = [
  { id: 1, tipo: 'gasto', categoria: 'Servicios', descripcion: 'Agua', monto: 12, fecha: '2026-06-20' },
];

describe('ListaTransacciones', () => {
  it('muestra un mensaje claro cuando no hay transacciones', () => {
    render(<ListaTransacciones transacciones={[]} onEditar={vi.fn()} onEliminar={vi.fn()} />);

    expect(screen.getByText(/aun no tienes transacciones/i)).toBeInTheDocument();
  });

  it('muestra las transacciones recibidas', () => {
    render(<ListaTransacciones transacciones={transacciones} onEditar={vi.fn()} onEliminar={vi.fn()} />);

    expect(screen.getByText('Agua')).toBeInTheDocument();
    expect(screen.getByText('-$12.00')).toBeInTheDocument();
  });
});
