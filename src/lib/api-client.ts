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

export const api = Axios.create({
  baseURL: env.API_URL,
});

api.interceptors.request.use(authRequestInterceptor);
api.interceptors.response.use(
  (response) => {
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
