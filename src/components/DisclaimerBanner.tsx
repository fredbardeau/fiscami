"use client";

import { useState } from "react";

export default function DisclaimerBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 text-sm text-amber-800 flex items-center justify-between">
      <p>
        <strong>FiscAmi est un outil pédagogique.</strong> Il ne fournit pas de
        conseil fiscal au sens légal. Vérifiez toujours les recommandations sur{" "}
        <a
          href="https://www.impots.gouv.fr"
          target="_blank"
          rel="noopener noreferrer"
          className="underline font-medium"
        >
          impots.gouv.fr
        </a>
        . Vos documents sont envoyés à l&apos;API Anthropic pour analyse et ne sont
        pas stockés.
      </p>
      <button
        onClick={() => setDismissed(true)}
        className="ml-4 text-amber-600 hover:text-amber-800 shrink-0 cursor-pointer"
        aria-label="Fermer"
      >
        ✕
      </button>
    </div>
  );
}
