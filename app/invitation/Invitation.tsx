"use client";

import { useEffect, useState } from "react";
import Services, { type ServiceRate } from "@/components/Services";

type Sheet = "loading" | "unavailable" | "error" | ServiceRate[];

export default function Invitation() {
  const [sheet, setSheet] = useState<Sheet>("loading");

  useEffect(() => {
    let pending: AbortController | undefined;
    async function open() {
      pending?.abort();
      // The fragment stays out of the page request and link previews.
      const token = window.location.hash.slice(1);
      if (!/^[A-Za-z0-9_-]{43}$/.test(token)) {
        setSheet("unavailable");
        return;
      }
      pending = new AbortController();
      const { signal } = pending;
      setSheet("loading");
      try {
        const response = await fetch("/invitation/open", {
          method: "POST",
          headers: { Authorization: "Bearer " + token },
          cache: "no-store",
          redirect: "error",
          signal,
        });
        const result = response.ok ? await response.json() : response.status === 404 ? "unavailable" : "error";
        if (!signal.aborted) setSheet(result);
      } catch {
        if (!signal.aborted) setSheet("error");
      }
    }

    open();
    window.addEventListener("hashchange", open);
    return () => {
      pending?.abort();
      window.removeEventListener("hashchange", open);
    };
  }, []);

  if (Array.isArray(sheet)) return <Services services={sheet} />;

  return (
    <div className="container-page section-space min-h-[55vh]" role="status">
      <p className="eyebrow text-brand-blue">Page Review Studio</p>
      <h1 className="display mt-5 text-5xl sm:text-6xl">
        {sheet === "loading" ? "Opening your invitation…" :
          sheet === "error" ? "We couldn’t open your invitation." : "Private invitation"}
      </h1>
      {sheet === "unavailable" && (
        <p className="mt-6 max-w-lg text-lg">Open the complete link Krystal sent you. If it no longer works, please ask her for a new link.</p>
      )}
      {sheet === "error" && (
        <button className="mt-6 bg-brand-blue px-6 py-3 text-brand-cream" onClick={() => window.location.reload()}>
          Try again
        </button>
      )}
    </div>
  );
}
