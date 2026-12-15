import { defineStore } from 'pinia';
import {
  createDeliveryAddressService,
  responseToMapReducer,
  setLogoutInterceptor
} from '@/services/huitzilopochtli';
import { useAuthStore } from '@/stores/authentication';

const authStore = useAuthStore();
const bearerToken = authStore.bearerToken;
setLogoutInterceptor(() => authStore.logout());

const deliveryAddressService = createDeliveryAddressService(bearerToken);

export const useSalesDeliveryAddressStore = defineStore('huitzilopochtli-delivery-address', {
  state: () => ({
    deliveryAddressList: {},
    selectedDeliveryAddress: null,
  }),

  getters: {
    deliveryAddresses: (state) => Object.values(state.deliveryAddressList),
  },

  actions: {
    async fetchDeliveryAddressList(pagination = null) {
      const { data } = await deliveryAddressService.fetchDeliveryAddressList(pagination);
      this.$patch((state) => state.deliveryAddressList = responseToMapReducer(data.data));
    },

    async fetchOneDeliveryAddress(delivery_address_id) {
      if (this.deliveryAddressList[delivery_address_id]) {
        this.$patch((state) => state.selectedDeliveryAddress = this.deliveryAddressList[delivery_address_id]);
        return;
      }

      const { data } = await deliveryAddressService.fetchDeliveryAddress(delivery_address_id);
      this.$patch((state) => state.selectedDeliveryAddress = { id: data.data.id, ...data.data.attributes });
    },

    async createDeliveryAddress(deliveryAddress) {
      const { data } = await deliveryAddressService.createDeliveryAddress(deliveryAddress);
      this.$patch((state) => Object.assign(state.deliveryAddressList, responseToMapReducer([data.data])));
    },

    async updateDeliveryAddress({ id, ...deliveryAddress }) {
      const updatedDeliveryAddress = { id, ...deliveryAddress };
      await deliveryAddressService.updateDeliveryAddress(updatedDeliveryAddress);
      // The form data lacks the relationships, so drop the entry and let the next read fetch it
      this.$patch((state) => delete state.deliveryAddressList[id]);
    },

    async deleteDeliveryAddress(delivery_address_id) {
      await deliveryAddressService.deleteDeliveryAddress(delivery_address_id);
      this.$patch((state) => delete state.deliveryAddressList[delivery_address_id]);
    },
  },
});
