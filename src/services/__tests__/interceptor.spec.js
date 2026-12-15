import axios from 'axios';
import { createPinia, setActivePinia } from 'pinia';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { setTokenInterceptor, setUnauthorizedInterceptor } from '../interceptor';
import { useAuthStore } from '@/stores/authentication';

// the real router would start loading views after the test is over
vi.mock('@/router', () => ({ default: { push: vi.fn() } }));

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

describe('unauthorized interceptor', () => {
  beforeEach(() => setActivePinia(createPinia()));

  const failWith = (status) => {
    const connector = axios.create({ adapter: () => Promise.reject({ response: { status } }) });
    const logout = vi.fn();
    setUnauthorizedInterceptor(connector, logout);
    return connector.get('/').catch(() => logout);
  };

  it('logs out when the session is gone but not when something is forbidden', async () => {
    expect(await failWith(401)).toHaveBeenCalled();
    expect(await failWith(403)).not.toHaveBeenCalled();
  });
});
