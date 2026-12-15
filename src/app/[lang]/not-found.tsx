import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70svh] flex-col items-center justify-center gap-6 bg-ink px-6 pt-24 text-center">
      <p className="font-display text-7xl font-bold text-gold-gradient sm:text-8xl">
        404
      </p>
      <h1 className="font-display text-2xl text-white sm:text-3xl">
        Página não encontrada
      </h1>
      <p className="max-w-md text-sm leading-relaxed text-muted sm:text-base">
        O conteúdo que procura não existe ou foi movido. Volte ao início para
        descobrir a música de Laura Humba.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-light via-gold to-gold-deep px-6 py-3 text-sm font-semibold text-ink transition-all hover:brightness-110"
      >
        Voltar ao Início <span aria-hidden="true">▸</span>
      </Link>
    </div>
  );
}
