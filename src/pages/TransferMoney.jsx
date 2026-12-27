import { useState } from 'react';
import { Link } from 'react-router';
import { NavigationLinks } from '../components/BankingSidebar';
import Brand from '../components/Brand';
import BrandMark from '../components/BrandMark';
import Icon from '../components/Icon';

const availableBalance = 24680.5;

const recipients = [
    { id: 'maya', name: 'Maya Chen', account: '•••• 1038' },
    { id: 'jordan', name: 'Jordan Lee', account: '•••• 7712' },
    { id: 'alex', name: 'Alex Morgan', account: '•••• 4829' },
];

const formatCurrency = (amount) =>
    amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' });

export default function TransferMoney() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [recipientId, setRecipientId] = useState('');
    const [amount, setAmount] = useState('');
    const [note, setNote] = useState('');
    const [review, setReview] = useState(null);
    const [confirmed, setConfirmed] = useState(false);

    function handleSubmit(event) {
        event.preventDefault();
        const recipient = recipients.find((item) => item.id === recipientId);
        const transferAmount = Number(amount);

        if (!recipient || !Number.isFinite(transferAmount) || transferAmount <= 0) return;
        if (transferAmount > availableBalance) return;

        setReview({ recipient, amount: transferAmount, note: note.trim() });
    }

    function editTransfer() {
        setReview(null);
        setConfirmed(false);
    }

    return (
        <div className="min-h-screen bg-[#f7f8fc] text-slate-900 lg:flex">
            <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 sm:py-10">
                <div className="mx-auto max-w-3xl">
                    <header className="mb-8 lg:hidden">
                        <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
                                    aria-expanded={mobileMenuOpen}
                                    aria-label={
                                        mobileMenuOpen
                                            ? 'Close navigation menu'
                                            : 'Open navigation menu'
                                    }
                                    className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-slate-700"
                                >
                                    <span className="flex flex-col gap-1">
                                        <span className="h-0.5 w-4 rounded bg-current" />
                                        <span className="h-0.5 w-4 rounded bg-current" />
                                        <span className="h-0.5 w-4 rounded bg-current" />
                                    </span>
                                </button>
                                <Link
                                    to="/"
                                    className="flex items-center gap-2 text-base font-semibold"
                                >
                                    <BrandMark />
                                    <span>
                                        Banking<span className="text-violet-600">.</span>
                                    </span>
                                </Link>
                            </div>
                            <Link
                                to="/"
                                className="text-sm font-medium text-slate-600 hover:text-violet-700"
                            >
                                Dashboard
                            </Link>
                        </div>
                        {mobileMenuOpen && (
                            <div className="mt-4 rounded-2xl bg-[#17151f] px-4 py-5">
                                <Brand />
                                <div className="mt-5">
                                    <NavigationLinks onNavigate={() => setMobileMenuOpen(false)} />
                                </div>
                            </div>
                        )}
                    </header>

                    <div className="mb-6">
                        <p className="text-sm font-semibold tracking-[0.16em] text-violet-600 uppercase">
                            Payments
                        </p>
                        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                            Transfer money
                        </h1>
                        <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
                            Send money to a saved recipient from your primary account.
                        </p>
                    </div>

                    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_260px]">
                        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_4px_18px_rgba(15,23,42,0.025)] sm:p-7">
                            {confirmed ? (
                                <div aria-live="polite" className="py-5 text-center sm:py-10">
                                    <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-50 text-emerald-600">
                                        <Icon name="income" className="h-6 w-6" />
                                    </span>
                                    <h2 className="mt-5 text-xl font-semibold">
                                        Demo transfer reviewed
                                    </h2>
                                    <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                                        This is a demonstration only. No money was moved and no bank
                                        transaction was submitted.
                                    </p>
                                    <button
                                        type="button"
                                        onClick={editTransfer}
                                        className="mt-6 inline-flex h-11 items-center justify-center rounded-xl bg-violet-600 px-5 text-sm font-semibold text-white transition hover:bg-violet-700"
                                    >
                                        Make another transfer
                                    </button>
                                </div>
                            ) : review ? (
                                <div aria-live="polite">
                                    <h2 className="text-lg font-semibold">Review transfer</h2>
                                    <p className="mt-1 text-sm text-slate-500">
                                        Check these demo details before continuing.
                                    </p>
                                    <dl className="mt-6 divide-y divide-slate-100 rounded-xl border border-slate-200 px-4">
                                        <div className="flex justify-between gap-4 py-4 text-sm">
                                            <dt className="text-slate-500">To</dt>
                                            <dd className="text-right font-medium">
                                                {review.recipient.name}{' '}
                                                <span className="text-slate-400">
                                                    {review.recipient.account}
                                                </span>
                                            </dd>
                                        </div>
                                        <div className="flex justify-between gap-4 py-4 text-sm">
                                            <dt className="text-slate-500">Amount</dt>
                                            <dd className="font-semibold">
                                                {formatCurrency(review.amount)}
                                            </dd>
                                        </div>
                                        {review.note && (
                                            <div className="flex justify-between gap-4 py-4 text-sm">
                                                <dt className="text-slate-500">Note</dt>
                                                <dd className="max-w-[65%] text-right font-medium">
                                                    {review.note}
                                                </dd>
                                            </div>
                                        )}
                                    </dl>
                                    <p className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-800">
                                        Demo only: confirming will not send money or contact a bank.
                                    </p>
                                    <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                                        <button
                                            type="button"
                                            onClick={editTransfer}
                                            className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-200 px-5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                                        >
                                            Edit details
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setConfirmed(true)}
                                            className="inline-flex h-11 items-center justify-center rounded-xl bg-violet-600 px-5 text-sm font-semibold text-white transition hover:bg-violet-700"
                                        >
                                            Confirm demo transfer
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit}>
                                    <h2 className="text-lg font-semibold">Transfer details</h2>
                                    <p className="mt-1 text-sm text-slate-500">
                                        Choose a recipient and enter an amount.
                                    </p>

                                    <div className="mt-6 space-y-5">
                                        <div>
                                            <span className="mb-2 block text-sm font-medium text-slate-700">
                                                From account
                                            </span>
                                            <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                                                <div>
                                                    <p className="text-sm font-medium">
                                                        Primary account
                                                    </p>
                                                    <p className="mt-1 text-xs text-slate-500">
                                                        Checking · •••• 4829
                                                    </p>
                                                </div>
                                                <span className="text-xs font-medium text-emerald-700">
                                                    {formatCurrency(availableBalance)}
                                                </span>
                                            </div>
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="transfer-recipient"
                                                className="mb-2 block text-sm font-medium text-slate-700"
                                            >
                                                Recipient
                                            </label>
                                            <select
                                                id="transfer-recipient"
                                                required
                                                value={recipientId}
                                                onChange={(event) =>
                                                    setRecipientId(event.target.value)
                                                }
                                                className="h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 transition outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
                                            >
                                                <option value="" disabled>
                                                    Select a saved recipient
                                                </option>
                                                {recipients.map((item) => (
                                                    <option key={item.id} value={item.id}>
                                                        {item.name} · {item.account}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="transfer-amount"
                                                className="mb-2 block text-sm font-medium text-slate-700"
                                            >
                                                Amount
                                            </label>
                                            <div className="flex h-12 items-center rounded-xl border border-slate-200 px-3 transition focus-within:border-violet-400 focus-within:ring-4 focus-within:ring-violet-100">
                                                <span className="text-sm text-slate-400">$</span>
                                                <input
                                                    id="transfer-amount"
                                                    type="number"
                                                    inputMode="decimal"
                                                    min="0.01"
                                                    max={availableBalance}
                                                    step="0.01"
                                                    required
                                                    value={amount}
                                                    onChange={(event) =>
                                                        setAmount(event.target.value)
                                                    }
                                                    placeholder="0.00"
                                                    className="h-full w-full bg-transparent px-2 text-sm text-slate-900 outline-none"
                                                />
                                                <span className="text-xs font-medium text-slate-400">
                                                    USD
                                                </span>
                                            </div>
                                            {amount && Number(amount) > availableBalance && (
                                                <p className="mt-2 text-xs text-rose-600">
                                                    Amount exceeds the available demo balance.
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="transfer-note"
                                                className="mb-2 block text-sm font-medium text-slate-700"
                                            >
                                                Note{' '}
                                                <span className="font-normal text-slate-400">
                                                    · Optional
                                                </span>
                                            </label>
                                            <input
                                                id="transfer-note"
                                                type="text"
                                                maxLength={100}
                                                value={note}
                                                onChange={(event) => setNote(event.target.value)}
                                                placeholder="What's this transfer for?"
                                                className="h-12 w-full rounded-xl border border-slate-200 px-3 text-sm text-slate-900 transition outline-none placeholder:text-slate-400 focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
                                            />
                                        </div>
                                    </div>

                                    <p className="mt-5 rounded-xl bg-violet-50 px-4 py-3 text-xs leading-5 text-violet-800">
                                        Demo interface only. This form does not send money or
                                        connect to a bank.
                                    </p>
                                    <button
                                        type="submit"
                                        disabled={
                                            Boolean(amount) && Number(amount) > availableBalance
                                        }
                                        className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        Review transfer
                                        <Icon name="arrowRight" className="h-4 w-4" />
                                    </button>
                                </form>
                            )}
                        </section>

                        <aside className="h-fit rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_4px_18px_rgba(15,23,42,0.025)]">
                            <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-50 text-violet-700">
                                <Icon name="shield" className="h-5 w-5" />
                            </span>
                            <h2 className="mt-4 text-sm font-semibold">A secure way to pay</h2>
                            <p className="mt-2 text-sm leading-6 text-slate-500">
                                Always review the recipient and amount before confirming a transfer.
                            </p>
                            <div className="mt-5 border-t border-slate-100 pt-4">
                                <p className="text-xs font-medium text-slate-500">
                                    Transfer timing
                                </p>
                                <p className="mt-1 text-sm font-medium text-slate-800">
                                    Usually arrives instantly
                                </p>
                                <p className="mt-1 text-xs text-slate-400">Demo information</p>
                            </div>
                        </aside>
                    </div>
                </div>
            </main>
        </div>
    );
}
