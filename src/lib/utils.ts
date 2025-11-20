// Utility for checking token expiry and silent refresh
export function isTokenExpiring(token: string): boolean {
  if (!token) return false;
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const exp = payload.exp * 1000;
    return exp - Date.now() < 5 * 60 * 1000;
  } catch {
    return false;
  }
}

export function getRedirectUrl(): string {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    return params.get('redirect') || '/';
  }
  return '/';
}
