"use client";

import { useState } from "react";
import { wedding } from "@/lib/wedding";

/** Share the live site URL (whatever domain it is deployed on). */
export function ShareButton({ className = "btn btn-gold", label = "शेयर करें" }: { className?: string; label?: string }) {
  const [note, setNote] = useState<string | null>(null);

  const share = async () => {
    const url = `${window.location.origin}${window.location.pathname}`;
    const text = wedding.site.shareText;
    if (navigator.share) {
      try {
        await navigator.share({ title: wedding.couple, text, url });
        return;
      } catch (e) {
        if ((e as DOMException)?.name === "AbortError") return;
      }
    }
    // WhatsApp fallback
    const wa = `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`;
    const win = window.open(wa, "_blank", "noopener,noreferrer");
    if (!win) {
      try {
        await navigator.clipboard.writeText(url);
        setNote("लिंक कॉपी हो गया");
        setTimeout(() => setNote(null), 2500);
      } catch {
        window.location.href = wa;
      }
    }
  };

  return (
    <span className="relative inline-flex flex-col items-center">
      <button type="button" onClick={share} className={className}>
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <path
            fill="currentColor"
            d="M18 16a3 3 0 0 0-2.4 1.2l-6.7-3.4a3 3 0 0 0 0-1.6l6.7-3.4A3 3 0 1 0 15 7l-6.7 3.4a3 3 0 1 0 0 3.2L15 17a3 3 0 1 0 3-1Z"
          />
        </svg>
        {label}
      </button>
      {note && (
        <span role="status" className="absolute -bottom-8 whitespace-nowrap font-sans text-sm opacity-80">
          {note}
        </span>
      )}
    </span>
  );
}
