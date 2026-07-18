import axios from 'axios';
import { api } from './api';

export class HttpError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
  }
}

export async function httpGet<T>(path: string, signal?: AbortSignal): Promise<T> {
  try {
    const response = await api.get<T>(path, { signal });
    return response.data;
  } catch (error) {
    // Preserve cancellation semantics — an aborted request is not an error.
    if (axios.isCancel(error)) throw error;

    if (axios.isAxiosError(error)) {
      const status = error.response?.status ?? 0;
      throw new HttpError(status, `Request to ${path} failed with status ${status}`);
    }

    throw error;
  }
}
