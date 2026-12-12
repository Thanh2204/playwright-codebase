function shortId(): string {
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.random().toString(36).substring(2, 6);
  return `${timestamp}-${random}`;
}

export function uniqueName(prefix: string): string {
  return `${prefix} ${shortId()}`;
}

export function uniqueSlug(prefix: string): string {
  const cleanPrefix = prefix
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return `${cleanPrefix}-${shortId()}`;
}
