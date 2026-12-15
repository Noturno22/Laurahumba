"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[70svh] flex-col items-center justify-center gap-6 bg-ink px-6 pt-24 text-center">
      <p className="font-display text-5xl font-bold text-gold-gradient">
        Ops...
      </p>
      <h1 className="font-display text-2xl text-white sm:text-3xl">
        Algo correu mal
      </h1>
      <p className="max-w-md text-sm leading-relaxed text-muted sm:text-base">
        Ocorreu um erro inesperado. Pode tentar novamente ou voltar ao início.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-light via-gold to-gold-deep px-6 py-3 text-sm font-semibold text-ink transition-all hover:brightness-110"
        >
          Tentar novamente
        </button>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-gold/70 px-6 py-3 text-sm font-semibold text-gold-light transition-all hover:bg-gold/10"
        >
          Voltar ao Início
        </Link>
      </div>
    </div>
  );
}
