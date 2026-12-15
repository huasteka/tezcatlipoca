import { createPinia, setActivePinia } from 'pinia';
import { beforeEach, describe, expect, it } from 'vitest';
import { useAuthStore } from '@/stores/authentication';

describe('permissions of the signed-in user', () => {
  beforeEach(() => setActivePinia(createPinia()));

  it('allows only what the profile lists', () => {
    const store = useAuthStore();

    store.profile = null;
    expect(store.can('sales.sale.read')).toBe(false);

    store.profile = { permissions: ['sales.sale.read'] };
    expect(store.can('sales.sale.read')).toBe(true);
    expect(store.can('procurement.purchase.read')).toBe(false);
    expect(store.canAny('sales.')).toBe(true);
    expect(store.canAny('finance.')).toBe(false);
  });
});
