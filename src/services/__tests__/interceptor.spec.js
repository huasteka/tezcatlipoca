import axios from 'axios';
import { createPinia, setActivePinia } from 'pinia';
import { beforeEach, describe, expect, it } from 'vitest';
import { setTokenInterceptor } from '../interceptor';
import { useAuthStore } from '@/stores/authentication';

describe('token interceptor', () => {
  beforeEach(() => setActivePinia(createPinia()));

  it('sends the token of the current login, not the one the service was built with', async () => {
    const connector = axios.create({ adapter: async (config) => ({ data: config.headers.Authorization }) });
    setTokenInterceptor(connector);
    const config = { headers: { Authorization: 'Bearer old' } };

    useAuthStore().token = 'first';
    expect((await connector.get('/', config)).data).toBe('Bearer first');

    useAuthStore().token = 'second';
    expect((await connector.get('/', config)).data).toBe('Bearer second');
  });
});
