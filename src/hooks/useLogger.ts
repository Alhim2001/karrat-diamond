'use client';
export default function useLogger() {
  return (event: string, payload?: unknown) => {
    const logs = JSON.parse(localStorage.getItem('logs') || '[]');
    logs.unshift({ ts: Date.now(), event, payload });
    localStorage.setItem('logs', JSON.stringify(logs));
  };
}
