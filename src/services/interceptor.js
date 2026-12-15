import router from '@/router';
import NotificationService from '@/services/notify';
import { useAuthStore } from '@/stores/authentication';

// Stores build their services once, so read the token again for every request
export function setTokenInterceptor(axiosConnector) {
  axiosConnector.interceptors.request.use((request) => {
    request.headers.Authorization = `Bearer ${useAuthStore().token}`;
    return request;
  });
}

export function setUnauthorizedInterceptor(axiosConnector, logoutCallback) {
  axiosConnector.interceptors.response.use((response) => response, (error) => {
    if (error.response?.status === 401) {
      logoutCallback(error);
      router.push({ path: '/' });
    } else if (error.response?.status === 403) {
      NotificationService.notifyError('Your role does not allow this', 'Forbidden');
    }
    return Promise.reject(error);
  })
}