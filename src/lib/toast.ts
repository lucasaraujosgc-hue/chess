export function showToast(msg: string) {
  window.dispatchEvent(new CustomEvent('academia-toast', { detail: msg }));
}
