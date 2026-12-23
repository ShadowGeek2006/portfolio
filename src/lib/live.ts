export async function getLive(url?: string): Promise<{ at: string } | null> {
  if (!url || !/^https?:\/\//i.test(url)) return null;
  try {
    const res = await fetch(url, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return null;
    const rawDate = res.headers.get("date");
    const d = rawDate ? new Date(rawDate) : new Date();
    const at = d.toLocaleTimeString("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    return { at };
  } catch {
    return null;
  }
}
