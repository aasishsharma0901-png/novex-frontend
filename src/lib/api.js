const BASE_URL = (import.meta.env.VITE_API_URL ?? "http://localhost:8080").replace(/\/$/, "");

export class ApiError extends Error {
  constructor(message, { status = 0, fieldErrors = {} } = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

export async function request(path, options = {}) {
  let res;
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      ...options,
      headers: { "Content-Type": "application/json", ...options.headers },
    });
  } catch {
    throw new ApiError("We could not reach the server. Please check your connection and try again.");
  }

  let body = null;
  try {
    body = await res.json();
  } catch {
    // empty or non-JSON response (for example 204 No Content)
  }

  if (!res.ok) {
    throw new ApiError(body?.message ?? "Something went wrong. Please try again.", {
      status: res.status,
      fieldErrors: body?.fieldErrors ?? {},
    });
  }
  return body;
}

/* Public */
export const submitEnquiry = (data) =>
  request("/api/enquiries", { method: "POST", body: JSON.stringify(data) });

export const login = (email, password) =>
  request("/api/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });

/* Admin: every call carries the token and signs out on a 401 */
export function createAdminApi(token, onUnauthorized) {
  const base = "/api/admin/enquiries";

  const call = async (path, options = {}) => {
    try {
      return await request(path, {
        ...options,
        headers: { Authorization: `Bearer ${token}`, ...options.headers },
      });
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) onUnauthorized();
      throw err;
    }
  };

  return {
    list: ({ status = "", q = "", page = 0, size = 10 }) => {
      const params = new URLSearchParams({ page, size });
      if (status) params.set("status", status);
      if (q.trim()) params.set("q", q.trim());
      return call(`${base}?${params}`);
    },
    summary: () => call(`${base}/summary`),
    updateStatus: (id, status) =>
      call(`${base}/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) }),
    remove: (id) => call(`${base}/${id}`, { method: "DELETE" }),
  };
}