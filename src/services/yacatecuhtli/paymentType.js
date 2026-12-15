import { getFinanceList } from '../pages';

export default function createService(connector, headers) {
  return {
    createPaymentType(paymentType) {
      return connector.post('/payment-types', paymentType, headers);
    },

    updatePaymentType(paymentType) {
      return connector.put(`/payment-types/${paymentType.id}`, paymentType, headers);
    },

    deletePaymentType(paymentTypeId) {
      return connector.delete(`/payment-types/${paymentTypeId}`, headers);
    },

    fetchPaymentType(paymentTypeId) {
      return connector.get(`/payment-types/${paymentTypeId}`, headers);
    },

    fetchPaymentTypeList(pagination = null) {
      return getFinanceList(connector, '/payment-types', headers, pagination);
    },
  }
}
