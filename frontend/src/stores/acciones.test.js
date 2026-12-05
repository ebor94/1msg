import { describe, it, expect, beforeEach, vi } from 'vitest';
import { setActivePinia, createPinia } from 'pinia';
import { useAcciones } from './acciones';
import { useConversaciones } from './conversaciones';

describe('store acciones · marcarNoLeido', () => {
  beforeEach(() => { setActivePinia(createPinia()); localStorage.setItem('wa_token', 't'); });

  it('marca no leído, sube el badge del item y refresca los contadores', async () => {
    const conv = useConversaciones();
    conv.items = [{ id: 5, noLeidos: 0, contacto: { nombreWa: 'Ana' } }];
    const refrescar = vi.spyOn(conv, 'refrescarContadores').mockImplementation(() => {});

    global.fetch = vi.fn().mockResolvedValue({ ok: true, status: 200, json: async () => ({ ok: true }) });

    await useAcciones().marcarNoLeido(5);

    expect(global.fetch).toHaveBeenCalledWith('/api/conversaciones/5/no-leido', expect.objectContaining({ method: 'POST' }));
    expect(conv.items[0].noLeidos).toBe(1);
    expect(refrescar).toHaveBeenCalled(); // el contador del filtro de no leídos debe actualizarse
  });
});
