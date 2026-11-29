export class ApiError extends Error {
  status: number;

  constructor(message: string, status = 500) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export async function httpGet<T>(url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new ApiError(
      `Помилка запиту (${response.status}): ${response.statusText || 'Невідома помилка'}`,
      response.status
    );
  }

  return (await response.json()) as T;
}
