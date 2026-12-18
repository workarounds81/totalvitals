// Prefixes site paths with the deploy base ("/" on Cloudflare, "/totalvitals/" on the GitHub Pages preview).
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
export const u = (path) => BASE + path;
export const stripBase = (path) => (BASE && path.startsWith(BASE) ? path.slice(BASE.length) || '/' : path);
