export function url(page = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return page ? `${base}/${page}/` : `${base}/`;
}

export function asset(path) {
  return url() + path;
}
