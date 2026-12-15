import { getSalesList } from '../pages';

export default function createService(connector, headers) {
  return {
    createMerchandise(merchandise) {
      return connector.post('/merchandises', merchandise, headers);
    },

    updateMerchandise({ id, ...merchandise }) {
      return connector.put(`/merchandises/${id}`, { ...merchandise }, headers);
    },

    deleteMerchandise(merchandise_id) {
      return connector.delete(`/merchandises/${merchandise_id}`, headers);
    },

    fetchMerchandise(merchandise_id) {
      return connector.get(`/merchandises/${merchandise_id}`, headers);
    },

    fetchMerchandiseList(pagination = null) {
      return getSalesList(connector, '/merchandises', headers, pagination);
    },
  }
}
