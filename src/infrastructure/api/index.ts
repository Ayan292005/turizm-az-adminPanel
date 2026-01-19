import { HttpError } from '@infrastructure/api/HttpError.ts';
import { BackendErrorResponse } from '@infrastructure/api/IBackendError.ts';
import { deepTrim } from '@infrastructure/utils/deepTrim.ts';
import { getAccessToken } from '@infrastructure/utils/getAccessToken.ts';
import { stringify } from '@infrastructure/utils/stringify.ts';
import axios, { AxiosError, InternalAxiosRequestConfig, Method } from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_API as string,
  timeout: 60000,
});

const DEFAULT_HEADERS = {
  'Content-Type': 'application/json',
};

api.interceptors.request.use(
  (
    config: InternalAxiosRequestConfig,
  ): InternalAxiosRequestConfig | Promise<InternalAxiosRequestConfig> => {
    const accessToken: string = getAccessToken();

    config.headers.Authorization = `Bearer ${accessToken}`;
    return config;
  },
);

type HttpParams = Record<string, unknown>;

type HttpProps<D = unknown> = {
  url: string;
  params?: HttpParams;
  method?: Method;
  data?: D;
  headers?: Record<string, string>;
};

export const http = async <T, D = unknown>({
  url,
  params = {},
  headers = {},
  method = 'GET',
  data,
}: HttpProps<D>): Promise<T> => {
  const query = params
    ? `?${stringify({
        ...params,
      })}`
    : '';

  try {
    const mergedHeaders = { ...DEFAULT_HEADERS, ...headers };
    const contentType = mergedHeaders['Content-Type'];

    let processedData = data;
    if (contentType === 'application/json' && data !== undefined) {
      processedData = deepTrim(data);
    }

    const response = await api.request<T>({
      url: `${url}${query}`,
      method,
      headers: mergedHeaders,
      data: processedData,
    });

    return response.data;
  } catch (e: unknown) {
    if (e instanceof AxiosError) {
      const error = e as AxiosError<BackendErrorResponse>;
      throw new HttpError(
        error.response?.data?.message || 'Unexpected error',
        error.response?.status || 500,
      );
    }

    throw new HttpError('Unexpected error', 500);
  }
};
