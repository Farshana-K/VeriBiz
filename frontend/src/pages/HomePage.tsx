import { PAGE_ROUTES } from '../constants/pageRoutes';
import { Link } from 'react-router-dom';

const steps = [
  'Enter business details',
  'Upload registration document',
  'Review and submit',
  'Receive the final decision by email',
];

export default function HomePage() {
  return (
    <div className="space-y-16">
      <section className="grid items-center gap-12 md:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <h1 className="text-5xl font-bold leading-[1.05] text-slate-900 md:text-6xl">
            Smart verification. Trusted businesses.
          </h1>
          <p className="max-w-lg text-lg leading-relaxed text-slate-600">
            Submit your business details and registration document. AI checks them first, then a
            reviewer makes the final decision.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link className="primary px-6 py-3 text-base" to={PAGE_ROUTES.APPLY}>
              Start application
            </Link>
            <Link className="secondary px-6 py-3 text-base" to={PAGE_ROUTES.RECOVER}>
              Resume draft
            </Link>
          </div>
        </div>

        {/* Registration certificate illustration */}
        <div className="relative mx-auto w-full max-w-sm" aria-hidden="true">
          <div className="absolute inset-0 translate-x-3 translate-y-3 rotate-3 rounded-2xl bg-teal-100" />
          <div className="relative -rotate-2 rounded-2xl border border-slate-200 bg-white p-7 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="h-9 w-9 rounded-lg bg-teal-700" />
              <div className="h-2 w-24 rounded bg-slate-200" />
            </div>
            <p className="mt-6 font-[family-name:var(--font-display)] text-xl font-bold text-slate-900">
              Certificate of Registration
            </p>
            <div className="mt-5 space-y-3">
              <div className="h-2.5 w-full rounded bg-slate-100" />
              <div className="h-2.5 w-5/6 rounded bg-slate-100" />
              <div className="h-2.5 w-2/3 rounded bg-slate-100" />
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="h-10 rounded-lg bg-slate-50 ring-1 ring-slate-200" />
              <div className="h-10 rounded-lg bg-slate-50 ring-1 ring-slate-200" />
            </div>
            <div className="absolute -bottom-6 -right-4 grid h-24 w-24 -rotate-12 place-items-center rounded-full border-4 border-double border-teal-600 bg-white/90 text-center text-sm font-bold leading-tight text-teal-700">
              <span>
                Verified
                <br />
                ✓
              </span>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="how-it-works">
        <h2 id="how-it-works" className="mb-6 text-2xl font-bold text-slate-900">
          How it works
        </h2>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s} className="relative rounded-2xl border border-slate-200 bg-white p-5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-teal-700 text-sm font-bold text-white">
                {i + 1}
              </span>
              <p className="mt-4 font-semibold leading-snug text-slate-800">{s}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}