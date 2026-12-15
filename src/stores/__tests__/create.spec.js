import { createPinia, setActivePinia } from 'pinia';
import { describe, expect, it, vi } from 'vitest';

const created = async () => ({ data: { data: { id: '7', attributes: { name: 'Bolt' } } } });

vi.mock('@/services/tepoztecatl', async (original) => ({
  ...await original(),
  createItemService: () => ({ createItem: created }),
}));
vi.mock('@/services/huitzilopochtli', async (original) => ({
  ...await original(),
  createProductService: () => ({ createProduct: created }),
}));

// the stores read the login when imported, so pinia has to exist first
setActivePinia(createPinia());
const { useStorageStore } = await import('../storage');
const { useSalesProductStore } = await import('../sales/product');

describe('a newly created record', () => {
  it('is stored with its fields, as a fetched one is', async () => {
    await useStorageStore().createItem({});
    await useSalesProductStore().createProduct({});

    expect(useStorageStore().itemList['7']).toEqual({ id: '7', name: 'Bolt' });
    expect(useSalesProductStore().productList['7']).toMatchObject({ id: '7', name: 'Bolt' });
  });
});
