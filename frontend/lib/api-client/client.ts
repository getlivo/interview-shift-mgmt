const getBaseUrl = () => process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

export type ApiError = {
  message: string;
  status: number;
  fieldErrors?: Record<string, string>;
};

async function parseResponse<T>(res: Response): Promise<T> {
  const text = await res.text();
  if (!text) return undefined as T;
  try {
    return JSON.parse(text) as T;
  } catch {
    return undefined as T;
  }
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const url = `${getBaseUrl()}${path}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!res.ok) {
    const body = await parseResponse<{
      message?: string;
      fieldErrors?: Record<string, string>;
    }>(res);
    const err: ApiError = {
      message: body?.message ?? res.statusText,
      status: res.status,
      fieldErrors: body?.fieldErrors,
    };
    throw err;
  }

  return parseResponse<T>(res);
}
