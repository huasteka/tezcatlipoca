const PAGE_SIZE = 100;

// shortcut: loads every record before showing any; add page controls when lists reach thousands
function createListGetter(pageParams, itemsKey) {
  return async function getList(connector, url, config, pagination = null) {
    if (pagination !== null) {
      return connector.get(url, { ...config, params: { ...config.params, ...pagination } });
    }

    const items = [];
    const included = [];
    let response;
    let batch;

    for (let page = 0; !batch || batch.length === PAGE_SIZE; page++) {
      response = await connector.get(url, { ...config, params: { ...config.params, ...pageParams(page) } });
      batch = response.data[itemsKey] || [];
      items.push(...batch);
      included.push(...(response.data.included || []));
    }

    return { ...response, data: { ...response.data, [itemsKey]: items, included } };
  };
}

export const getStorageList = createListGetter((page) => ({ current_page: page + 1, page_size: PAGE_SIZE }), 'data');

// Finance counts pages from zero and names its list `attributes`
export const getFinanceList = createListGetter((page) => ({ currentPage: page, pageSize: PAGE_SIZE }), 'attributes');

export const getSalesList = createListGetter((page) => ({ page: page + 1, page_size: PAGE_SIZE }), 'data');
