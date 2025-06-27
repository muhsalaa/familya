import Axios, { InternalAxiosRequestConfig } from 'axios';
import { toast } from 'sonner';

import { env } from '@/config/env';
import { paths } from '@/config/paths';

function authRequestInterceptor(config: InternalAxiosRequestConfig) {
  const currentLanguage = localStorage.getItem('lang') || 'id';

  if (config.headers) {
    config.headers.Accept = 'application/json';
    config.headers['Accept-Language'] = currentLanguage;
  }

  config.withCredentials = true;
  return config;
}

// Add development delay for GET requests only
const addDevDelay = (method?: string) => {
  if (import.meta.env.DEV && method?.toLowerCase() === 'get') {
    return new Promise((resolve) => setTimeout(resolve, 500));
  }
  return Promise.resolve();
};

export const api = Axios.create({
  baseURL: env.API_URL,
});

api.interceptors.request.use(authRequestInterceptor);
api.interceptors.response.use(
  async (response) => {
    await addDevDelay(response.config.method); // Add delay before returning response in dev for GET requests
    return response.data;
  },
  (error) => {
    if (error.response?.status >= 500) {
      toast.error('Terjadi kesalahan!', {
        description:
          'Kami mengalami kendala memproses perintahmu. Silahkan coba lagi',
      });
    }

    if (error.response?.status === 401) {
      const searchParams = new URLSearchParams();
      const redirectTo =
        searchParams.get('redirectTo') || window.location.pathname;
      window.location.href = paths.auth.login.getHref(redirectTo);
    }

    return Promise.reject(error.response?.data);
  },
);
