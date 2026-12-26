import { useState } from 'react';
import { Link } from 'react-router';
import AuthLayout from '../components/AuthLayout';
import EyeIcon from '../components/EyeIcon';
import BrandMark from '../components/BrandMark';

export default function SignIn() {
    const [showPassword, setShowPassword] = useState(false);

    function handleSubmit(event) {
        event.preventDefault();
    }

    return (
        <AuthLayout>
            <AuthLayout.Sidebar>
                <AuthLayout.SidebarBrand>
                    <BrandMark />
                    Banking
                </AuthLayout.SidebarBrand>

                <div className="relative z-10 my-auto">
                    <div className="mb-8 max-w-130">
                        <p className="mb-4 text-sm font-semibold tracking-[0.24em] text-violet-300 uppercase">
                            BANKING PLATFORM
                        </p>
                        <h1 className="max-w-120 text-4xl leading-[1.12] font-semibold tracking-[-0.04em] xl:text-[52px]">
                            Your money, in a safe place.
                        </h1>
                        <p className="mt-5 max-w-md text-base leading-7 text-slate-300">
                            Securely check your accounts, keep an eye on your spending, and manage
                            everyday banking with confidence.
                        </p>
                    </div>

                    <div className="relative ml-2 h-70 w-[min(90%,520px)] rounded-[28px] border border-white/10 bg-white/4 p-5 shadow-2xl backdrop-blur-sm xl:h-82.5">
                        <div className="absolute -top-5 -left-5 h-28 w-28 rounded-full bg-violet-500/20 blur-2xl" />
                        <div className="grid h-full place-items-center rounded-[20px] border border-white/[0.07] bg-[#121019] p-5 sm:p-8">
                            <div className="w-full max-w-92.5 rounded-2xl border border-white/10 bg-white/6 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.28)] sm:p-6">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-500/20 text-violet-200">
                                            <svg
                                                aria-hidden="true"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                className="h-5 w-5"
                                            >
                                                <path
                                                    d="M3 9h18M5 9v9m4-9v9m6-9v9m4-9v9M3 21h18M12 3l9 5H3l9-5z"
                                                    stroke="currentColor"
                                                    strokeWidth="1.6"
                                                    strokeLinejoin="round"
                                                />
                                            </svg>
                                        </span>
                                        <div>
                                            <p className="text-sm font-medium text-white">
                                                Account overview
                                            </p>
                                            <p className="mt-0.5 text-xs text-slate-400">
                                                Everyday account
                                            </p>
                                        </div>
                                    </div>
                                    <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.7)]" />
                                </div>

                                <div className="mt-6 border-t border-white/10 pt-5">
                                    <p className="text-xs font-medium tracking-[0.16em] text-slate-400 uppercase">
                                        Available balance
                                    </p>
                                    <p className="mt-2 text-3xl font-semibold tracking-tight text-white">
                                        ••••••••
                                    </p>
                                    <div className="mt-5 flex items-center justify-between rounded-xl bg-black/20 px-4 py-3">
                                        <span className="text-xs text-slate-400">
                                            Account number
                                        </span>
                                        <span className="text-sm font-medium tracking-[0.12em] text-slate-200">
                                            •••• 4829
                                        </span>
                                    </div>
                                </div>

                                <div className="mt-4 flex gap-3">
                                    <span className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/10 py-2.5 text-xs font-medium text-slate-200 hover:bg-[#1b1827]">
                                        <svg
                                            aria-hidden="true"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            className="h-4 w-4 text-violet-300"
                                        >
                                            <path
                                                d="M7 17L17 7M7 7h10v10"
                                                stroke="currentColor"
                                                strokeWidth="1.7"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                        Transfer
                                    </span>
                                    <span className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/10 py-2.5 text-xs font-medium text-slate-200 hover:bg-[#1b1827]">
                                        <svg
                                            aria-hidden="true"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            className="h-4 w-4 text-violet-300"
                                        >
                                            <path
                                                d="M4 5h16v15H4zM8 3v4m8-4v4M4 10h16"
                                                stroke="currentColor"
                                                strokeWidth="1.7"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                        Activity
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="relative z-10 flex items-center gap-3 text-sm text-slate-400">
                    <span className="flex -space-x-2">
                        <span className="h-8 w-8 rounded-full border-2 border-[#17151f] bg-[#d6bca8]" />
                        <span className="h-8 w-8 rounded-full border-2 border-[#17151f] bg-[#7691a8]" />
                        <span className="h-8 w-8 rounded-full border-2 border-[#17151f] bg-[#a98bc2]" />
                    </span>
                    <span>Trusted by 12,000+ users</span>
                </div>
            </AuthLayout.Sidebar>

            <AuthLayout.Content>
                <AuthLayout.MobileBrand>
                    <BrandMark />
                    Banking
                </AuthLayout.MobileBrand>

                <AuthLayout.Heading eyebrow="WELCOME BACK" title="Sign in to your banking account">
                    <p className="mt-3 text-[15px] text-slate-500">
                        Don&apos;t have an account?{' '}
                        <Link
                            to="/signup"
                            className="font-semibold text-violet-600 hover:text-violet-700"
                        >
                            Create one
                        </Link>
                    </p>
                </AuthLayout.Heading>

                <form className="space-y-5" onSubmit={handleSubmit}>
                    <div>
                        <label
                            htmlFor="email"
                            className="mb-2 block text-sm font-medium text-slate-700"
                        >
                            Email address
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            placeholder="you@example.com"
                            required
                            className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-[15px] transition outline-none placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="password"
                            className="mb-2 block text-sm font-medium text-slate-700"
                        >
                            Password
                        </label>
                        <div className="relative">
                            <input
                                id="password"
                                name="password"
                                type={showPassword ? 'text' : 'password'}
                                autoComplete="current-password"
                                placeholder="Enter your password"
                                required
                                className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 pr-12 text-[15px] transition outline-none placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword((visible) => !visible)}
                                className="absolute top-1/2 right-3 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                            >
                                <EyeIcon hidden={showPassword} />
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center justify-between gap-4">
                        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-600">
                            <input
                                type="checkbox"
                                name="remember"
                                className="h-4 w-4 rounded border-slate-300 accent-violet-600"
                            />
                            Remember me
                        </label>
                        <a
                            href="/forgot-password"
                            className="text-sm font-semibold text-violet-600 hover:text-violet-700"
                        >
                            Forgot password?
                        </a>
                    </div>

                    <button
                        type="submit"
                        className="h-12 w-full rounded-xl bg-violet-600 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(124,58,237,0.22)] transition hover:bg-violet-700 focus:ring-4 focus:ring-violet-200 focus:outline-none active:translate-y-px"
                    >
                        Sign in
                    </button>
                </form>

                <p className="mt-8 text-center text-xs leading-5 text-slate-400">
                    By continuing, you agree to our{' '}
                    <a href="/terms" className="font-medium text-slate-600 hover:text-violet-600">
                        Terms of Service
                    </a>{' '}
                    and{' '}
                    <a href="/privacy" className="font-medium text-slate-600 hover:text-violet-600">
                        Privacy Policy
                    </a>
                    .
                </p>
            </AuthLayout.Content>
        </AuthLayout>
    );
}
