export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (!['GET','HEAD','OPTIONS'].includes((init.method ?? 'GET').toUpperCase())) headers.set('X-Requested-With','ShinAura');
  const response = await fetch('/api/v1/' + path, {...init, headers, credentials:'same-origin'});
  if (response.status === 404) throw new Error('Not found');
  if (!response.ok) {
    const error=await response.json().catch(()=>null);
    throw new Error(error?.error?.message || 'Service unavailable');
  }
  if (response.status===204) return undefined as T;
  if ( !response.headers.get('content-type')?.includes('application/json')) throw new Error('Service unavailable');
  return response.json() as Promise<T>;
}
