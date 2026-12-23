"use client";

import { useEffect, useState } from "react";

export function OfflineAware() {
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      const reg = () => navigator.serviceWorker.register("/sw.js").catch(() => {});
      if (document.readyState === "complete") {
        reg();
      } else {
        window.addEventListener("load", reg, { once: true });
      }
    }

    const sync = () => setOffline(!navigator.onLine);
    sync();
    window.addEventListener("online", sync);
    window.addEventListener("offline", sync);
    return () => {
      window.removeEventListener("online", sync);
      window.removeEventListener("offline", sync);
    };
  }, []);

  if (!offline) return null;

  return (
    <div role="status" className="offline-pill">
      <span aria-hidden="true" className="text-[var(--ok)]">
        ●{" "}
      </span>
      Offline, and this site is still running.
    </div>
  );
}
