// 記録はこの端末の localStorage のみに保存する（外部送信なし）
export async function loadState<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return { ...fallback, ...(JSON.parse(raw) as Partial<T>) };
  } catch { return fallback; }
}
export async function saveState<T>(key: string, value: T): Promise<void> {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ }
}
