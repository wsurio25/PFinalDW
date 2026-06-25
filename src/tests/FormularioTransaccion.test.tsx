import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import { FormularioTransaccion } from '../components/FormularioTransaccion';
import type { Transaccion } from '../types';

describe('FormularioTransaccion', () => {
  it('guarda una nueva transaccion con los campos ingresados', async () => {
    const usuario = userEvent.setup();
    const guardar = vi.fn();

    render(<FormularioTransaccion onGuardar={guardar} onCancelarEdicion={vi.fn()} />);
    await usuario.selectOptions(screen.getByLabelText(/tipo/i), 'ingreso');
    await usuario.type(screen.getByLabelText(/descripcion/i), 'Pago de salario');
    await usuario.type(screen.getByLabelText(/monto/i), '1500');
    await usuario.click(screen.getByRole('button', { name: /agregar transaccion/i }));

    expect(guardar).toHaveBeenCalledWith(
      expect.objectContaining({
        tipo: 'ingreso',
        categoria: 'Salario',
        descripcion: 'Pago de salario',
        monto: 1500,
      }),
      undefined,
    );
  });

  it('muestra un error cuando el monto no es valido', async () => {
    const usuario = userEvent.setup();
    const guardar = vi.fn();

    render(<FormularioTransaccion onGuardar={guardar} onCancelarEdicion={vi.fn()} />);
    await usuario.type(screen.getByLabelText(/descripcion/i), 'Compra');
    await usuario.type(screen.getByLabelText(/monto/i), '0');
    await usuario.click(screen.getByRole('button', { name: /agregar transaccion/i }));

    expect(screen.getByText(/el monto debe ser mayor que cero/i)).toBeInTheDocument();
    expect(guardar).not.toHaveBeenCalled();
  });

  it('carga los datos de una transaccion para editarla', async () => {
    const usuario = userEvent.setup();
    const guardar = vi.fn();
    const transaccionEditando: Transaccion = {
      id: 8,
      tipo: 'gasto',
      categoria: 'Salud',
      descripcion: 'Consulta medica',
      monto: 35,
      fecha: '2026-06-01',
    };

    render(
      <FormularioTransaccion
        transaccionEditando={transaccionEditando}
        onGuardar={guardar}
        onCancelarEdicion={vi.fn()}
      />,
    );
    await usuario.clear(screen.getByLabelText(/descripcion/i));
    await usuario.type(screen.getByLabelText(/descripcion/i), 'Consulta general');
    await usuario.click(screen.getByRole('button', { name: /guardar cambios/i }));

    expect(guardar).toHaveBeenCalledWith(expect.objectContaining({ descripcion: 'Consulta general' }), 8);
  });
});
