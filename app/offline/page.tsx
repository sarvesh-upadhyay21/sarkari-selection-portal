import Link from "next/link";

export const metadata = { title: "You are offline | Sarkari Selection" };

export default function OfflinePage() {
  return (
    <section className="mx-auto flex min-h-[55vh] max-w-lg items-center justify-center px-4 py-12 text-center">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-2xl text-blue-800">
          <i className="fa-solid fa-wifi" aria-hidden="true" />
        </div>
        <h1 className="text-2xl font-black text-slate-900">You’re offline</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">This page has not been saved on your device yet. Check your connection and try again.</p>
        <Link href="/" className="mt-6 inline-flex rounded-xl bg-blue-800 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700">Try the home page</Link>
      </div>
    </section>
  );
}
