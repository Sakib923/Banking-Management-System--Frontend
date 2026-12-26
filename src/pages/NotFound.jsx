import { Link } from 'react-router';

export default function NotFound() {
    return (
        <main className="grid min-h-screen place-items-center bg-[#f7f8fc] px-5 text-center text-slate-900">
            <div>
                <p className="text-sm font-semibold tracking-[0.2em] text-violet-600 uppercase">
                    404
                </p>
                <h1 className="mt-3 text-3xl font-semibold tracking-tight">Page not found</h1>
                <p className="mt-2 text-sm text-slate-500">
                    The page you&apos;re looking for doesn&apos;t exist.
                </p>
                <Link
                    to="/"
                    className="mt-6 inline-flex h-11 items-center rounded-xl bg-violet-600 px-4 text-sm font-semibold text-white transition hover:bg-violet-700"
                >
                    Back to dashboard
                </Link>
            </div>
        </main>
    );
}