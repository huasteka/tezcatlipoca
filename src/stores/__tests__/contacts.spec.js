import { createPinia, setActivePinia } from 'pinia';
import { describe, expect, it, vi } from 'vitest';

const service = vi.hoisted(() => ({ createClientContact: vi.fn(), updateClientContact: vi.fn() }));

vi.mock('@/services/huitzilopochtli', async (original) => ({
  ...await original(),
  createClientService: () => service,
}));

// the store reads the login when imported, so pinia has to exist first
setActivePinia(createPinia());
const { useSalesClientStore } = await import('../sales/client');

describe('saving an existing contact', () => {
  it('updates it instead of creating another one', async () => {
    const store = useSalesClientStore();
    store.clientIncludedData = { contacts: {} };

    await store.updateClientContact('1', { id: '2', phone: '5' });

    expect(service.updateClientContact).toHaveBeenCalledWith('1', { id: '2', phone: '5' });
    expect(service.createClientContact).not.toHaveBeenCalled();
    expect(store.clientIncludedData.contacts['2']).toEqual({ id: '2', phone: '5' });
  });
});
