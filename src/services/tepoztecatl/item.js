import { getStorageList } from '../pages';

export default function createService(connector, headers) {
  return {
    createItem(item) {
      return connector.post('/items', item, headers);
    },

    updateItem({ id, ...item }) {
      return connector.put(`/items/${id}`, { ...item }, headers);
    },

    deleteItem(itemId) {
      return connector.delete(`/items/${itemId}`, headers);
    },

    fetchItem(itemId) {
      return connector.get(`/items/${itemId}`, headers);
    },

    fetchItemList(pagination = null) {
      return getStorageList(connector, '/items', headers, pagination);
    },
  };
}
