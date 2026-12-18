import PredictionForm from "@/components/PredictionForm";

export default function Home() {
  return (
    <div className="relative z-10 flex-1">
      <main className="mx-auto flex w-full max-w-6xl flex-col px-6 pb-20 pt-8 sm:px-10 lg:px-14">
        <header className="flex items-center gap-3">
          <svg
            viewBox="-10 -10 20 20"
            aria-hidden="true"
            className="h-5 w-5 text-ink"
            fill="currentColor"
          >
            <path d="M0 -9 L2 -2 L9 0 L2 2 L0 9 L-2 2 L-9 0 L-2 -2 Z" />
          </svg>
          <span className="font-display text-lg font-bold tracking-tight">
            Devoscope 2027
          </span>
        </header>

        <section className="mt-16 sm:mt-20 lg:mt-28">
          <h1 className="max-w-3xl text-balance font-display text-[clamp(2.25rem,5.5vw,4.25rem)] font-bold leading-[1.06] tracking-[-0.035em]">
            <span className="sm:block">What does 2027</span>{" "}
            <span className="sm:block">hold for your</span>{" "}
            <span className="sm:block">career?</span>
          </h1>
          <p className="mt-6 max-w-[34rem] text-sm leading-7 text-muted sm:text-base sm:leading-8">
            Enter your name and sign, and get a forecast for your year in tech.
            None of it is real. All of it is meant to be fun.
          </p>
        </section>

        <section id="forecast" className="mt-16 max-w-4xl sm:mt-20">
          <PredictionForm />
        </section>

        <footer className="mt-24 border-t border-line pt-6 text-sm text-muted">
          made for fun. predictions are random, not career advice.
        </footer>
      </main>
    </div>
  );
}