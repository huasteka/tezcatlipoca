import { describe, expect, it, vi } from 'vitest';
import { getFinanceList, getSalesList } from '../pages';

function connectorWith(...pages) {
  const get = vi.fn();
  pages.forEach((data) => get.mockResolvedValueOnce({ data }));
  return { get };
}

const records = (count) => Array.from({ length: count }, (_, id) => ({ id }));

describe('list paging', () => {
  it('keeps asking until a page comes back short', async () => {
    const connector = connectorWith(
      { data: records(100), included: [{ id: 'a' }] },
      { data: records(1), included: [{ id: 'b' }] },
    );

    const response = await getSalesList(connector, '/clients', {});

    expect(response.data.data).toHaveLength(101);
    expect(response.data.included).toEqual([{ id: 'a' }, { id: 'b' }]);
    expect(connector.get.mock.calls.map(([, config]) => config.params.page)).toEqual([1, 2]);
  });

  it('starts finance at page zero', async () => {
    const connector = connectorWith({ attributes: records(2) });

    await getFinanceList(connector, '/accounts', {});

    expect(connector.get).toHaveBeenCalledExactlyOnceWith('/accounts', { params: { currentPage: 0, pageSize: 100 } });
  });
});
