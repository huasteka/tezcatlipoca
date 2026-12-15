import { getFinanceList } from '../pages';

export default function createService(connector, headers) {
  return {
    createAccount(account) {
      return connector.post('/accounts', account, headers);
    },

    updateAccount(account) {
      return connector.put(`/accounts/${account.id}`, account, headers);
    },

    deleteAccount(accountId) {
      return connector.delete(`/accounts/${accountId}`, headers);
    },

    fetchAccount(accountId) {
      return connector.get(`/accounts/${accountId}`, headers);
    },

    fetchAccountList(pagination = null) {
      return getFinanceList(connector, '/accounts', headers, pagination);
    },
  }
}
