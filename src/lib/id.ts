let sequence = 0;

// Local session IDs only; replace with server-generated IDs when connecting an API.
export function createId(prefix: string): string {
  sequence += 1;
  return `${prefix}-${Date.now().toString(36)}-${sequence.toString(36)}`;
}
