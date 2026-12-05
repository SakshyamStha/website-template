const ABSOLUTE = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;

export function resolveMedia(url: string | null | undefined, base: string): string | null {
  if (!url) return null;
  if (!base || ABSOLUTE.test(url)) return url;
  return `${base.replace(/\/+$/, '')}/${url.replace(/^\/+/, '')}`;
}

export function youtubeId(url: string): string | null {
  const match = url.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([\w-]{11})/);
  if (match) return match[1];
  return /^[\w-]{11}$/.test(url) ? url : null;
}
