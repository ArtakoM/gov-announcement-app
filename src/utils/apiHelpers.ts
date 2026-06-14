export const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

export class RequestError extends Error {
  readonly status: number;

  constructor(status: number) {
    super(`Request failed with status ${status}`);
    this.name = 'RequestError';
    this.status = status;
  }
}

export class NotFoundError extends Error {
  constructor(message = 'Resource not found') {
    super(message);
    this.name = 'NotFoundError';
  }
}

export async function requestJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`);
  if (!response.ok) {
    throw new RequestError(response.status);
  }
  return (await response.json()) as T;
}
