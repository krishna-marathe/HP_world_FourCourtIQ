import { ApiClientError, ApiErrorBody } from "./errors";

export interface ResponseMeta {
  request_id: string;
  timestamp: string;
  api_version: string;
}

export interface SuccessEnvelope<T> {
  success: true;
  data: T;
  meta: ResponseMeta;
}

export interface ErrorEnvelope {
  success: false;
  error: ApiErrorBody;
  meta: ResponseMeta;
}

export interface PaginationMeta {
  page: number;
  page_size: number;
  total_items: number;
  total_pages: number;
}

const DEFAULT_BASE_URL =
  import.meta.env.VITE_API_BASE_URL?.toString() ?? "http://127.0.0.1:8000/api/v1";

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${DEFAULT_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;
  const isFormData = options.body instanceof FormData;
  const headers = new Headers(options.headers);
  if (!isFormData && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  let response: Response;
  try {
    response = await fetch(url, { ...options, headers });
  } catch {
    throw new ApiClientError(0, {
      code: "CONNECTION_UNAVAILABLE",
      message: "Backend service is unreachable. Verify the local API server is running.",
      details: [],
      retryable: true,
    });
  }

  const json = (await response.json()) as SuccessEnvelope<T> | ErrorEnvelope;
  if (!response.ok || !json.success) {
    const errBody =
      "error" in json
        ? json.error
        : {
            code: "INTERNAL_ERROR",
            message: `HTTP ${response.status} error`,
            details: [],
            retryable: false,
          };
    throw new ApiClientError(response.status, errBody);
  }

  return json.data;
}
