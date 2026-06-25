import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import { TarjetaTransaccion } from '../components/TarjetaTransaccion';
import type { Transaccion } from '../types';

const transaccion: Transaccion = {
  id: 10,
  tipo: 'ingreso',
  categoria: 'Salario',
  descripcion: 'Pago quincenal',
  monto: 750,
  fecha: '2026-06-22',
};

describe('TarjetaTransaccion', () => {
  it('muestra los datos principales de la transaccion', () => {
    render(<TarjetaTransaccion transaccion={transaccion} onEditar={vi.fn()} onEliminar={vi.fn()} />);

    expect(screen.getByText('Pago quincenal')).toBeInTheDocument();
    expect(screen.getByText(/Salario/)).toBeInTheDocument();
    expect(screen.getByText('+$750.00')).toBeInTheDocument();
  });

  it('notifica la transaccion seleccionada al editar', async () => {
    const usuario = userEvent.setup();
    const editar = vi.fn();

    render(<TarjetaTransaccion transaccion={transaccion} onEditar={editar} onEliminar={vi.fn()} />);
    await usuario.click(screen.getByRole('button', { name: /editar/i }));

    expect(editar).toHaveBeenCalledWith(transaccion);
  });

  it('elimina la transaccion cuando la confirmacion es aceptada', async () => {
    const usuario = userEvent.setup();
    const eliminar = vi.fn();
    vi.spyOn(window, 'confirm').mockReturnValue(true);

    render(<TarjetaTransaccion transaccion={transaccion} onEditar={vi.fn()} onEliminar={eliminar} />);
    await usuario.click(screen.getByRole('button', { name: /eliminar/i }));

    expect(eliminar).toHaveBeenCalledWith(10);
  });
});
