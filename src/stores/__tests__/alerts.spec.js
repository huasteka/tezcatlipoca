import { beforeEach, describe, expect, it } from 'vitest';
import { createPinia, setActivePinia } from 'pinia';
import { useAlertStore } from '../alerts';

describe('useAlertStore', () => {
  beforeEach(() => setActivePinia(createPinia()));

  it('adds alerts of each type', () => {
    const store = useAlertStore();
    store.success('saved');
    store.warning('careful');
    store.error('failed');

    expect(store.currentAlerts.map(({ type, message }) => ({ type, message }))).toEqual([
      { type: 'success', message: 'saved' },
      { type: 'warning', message: 'careful' },
      { type: 'error', message: 'failed' },
    ]);
  });

  it('removes an alert by id', () => {
    const store = useAlertStore();
    store.success('first');
    store.error('second');
    const [first, second] = store.currentAlerts;

    store.remove(first.id);

    expect(store.currentAlerts).toHaveLength(1);
    expect(store.currentAlerts[0].id).toBe(second.id);
  });
});
