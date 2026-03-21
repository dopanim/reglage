export async function apiFetch<T>(path: string, opts?: RequestInit & { token?: string | null }) {
  const url = path.startsWith("/api") ? path : `/api${path}`;

  const headers = new Headers(opts?.headers);
  headers.set("Content-Type", "application/json");
  if (opts?.token) headers.set("Authorization", `Bearer ${opts.token}`);

  const res = await fetch(url, {
    ...opts,
    headers,
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(text || `Request failed (${res.status})`);
  }

  return (await res.json()) as T;
}
