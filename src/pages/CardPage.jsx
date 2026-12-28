import { useState } from 'react';
import { Link } from 'react-router';
import { NavigationLinks } from '../components/BankingSidebar';
import Brand from '../components/Brand';
import BrandMark from '../components/BrandMark';
import Icon from '../components/Icon';
import SupplementaryCardManager from '../components/SupplementaryCardManager';

const initialCards = [
    {
        id: 'everyday-debit',
        name: 'Everyday debit',
        kind: 'Debit card',
        lastFour: '4829',
        expiry: '08/28',
        network: 'VISA',
        active: true,
        gradient: 'from-[#32274d] via-[#241d36] to-[#17151f]',
    },
    {
        id: 'rewards-credit',
        name: 'Rewards credit',
        kind: 'Credit card',
        lastFour: '1906',
        expiry: '11/29',
        network: 'VISA',
        active: true,
        creditLimit: 10000,
        gradient: 'from-[#1e4860] via-[#1b3449] to-[#171f2b]',
    },
    {
        id: 'virtual-shopping',
        name: 'Virtual shopping',
        kind: 'Virtual card',
        lastFour: '7351',
        expiry: '03/28',
        network: 'VISA',
        active: false,
        gradient: 'from-[#51412a] via-[#342c25] to-[#211d1a]',
    },
];

const formatCurrency = (amount) =>
    amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' });

export default function CardPage() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [cards, setCards] = useState(initialCards);
    const [statusMessage, setStatusMessage] = useState('');

    const activeCount = cards.filter((card) => card.active).length;
    const inactiveCount = cards.length - activeCount;
    const creditCard = cards.find((card) => card.kind === 'Credit card');

    function toggleCard(cardId) {
        const selectedCard = cards.find((card) => card.id === cardId);
        if (!selectedCard) return;

        const nextActiveState = !selectedCard.active;
        setCards((currentCards) =>
            currentCards.map((card) =>
                card.id === cardId ? { ...card, active: nextActiveState } : card,
            ),
        );
        setStatusMessage(
            `${selectedCard.name} ${nextActiveState ? 'activated' : 'deactivated'} in this demo.`,
        );
    }

    return (
        <div className="min-h-screen bg-[#f7f8fc] text-slate-900">
            <main className="min-w-0 px-4 py-6 sm:px-6 sm:py-10 lg:px-10">
                <div className="mx-auto max-w-300">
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
                                to="/transfer"
                                className="text-sm font-semibold text-violet-700 hover:text-violet-800"
                            >
                                Transfer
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

                    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <p className="text-sm font-medium text-violet-700">Card management</p>
                            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950 sm:text-[30px]">
                                Your cards
                            </h1>
                            <p className="mt-1.5 text-sm text-slate-500">
                                View your cards and manage their demo status.
                            </p>
                        </div>
                        <span className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700">
                            Demo account
                        </span>
                    </div>

                    <div className="mb-5 grid gap-4 sm:grid-cols-3">
                        {[
                            {
                                label: 'Active cards',
                                value: activeCount,
                                detail: 'Ready to use in this demo',
                                icon: 'cards',
                                color: 'bg-emerald-50 text-emerald-600',
                            },
                            {
                                label: 'Inactive cards',
                                value: inactiveCount,
                                detail: 'Temporarily unavailable',
                                icon: 'shield',
                                color: 'bg-amber-50 text-amber-600',
                            },
                            {
                                label: 'Primary credit limit',
                                value: creditCard
                                    ? formatCurrency(creditCard.creditLimit)
                                    : 'No credit card',
                                detail: creditCard
                                    ? `Rewards credit · •••• ${creditCard.lastFour}`
                                    : 'No credit account linked',
                                icon: 'bank',
                                color: 'bg-violet-50 text-violet-700',
                            },
                        ].map((summary) => (
                            <section
                                key={summary.label}
                                className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_4px_18px_rgba(15,23,42,0.025)]"
                            >
                                <span
                                    className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${summary.color}`}
                                >
                                    <Icon name={summary.icon} className="h-5 w-5" />
                                </span>
                                <div className="min-w-0">
                                    <p className="text-sm text-slate-500">{summary.label}</p>
                                    <p className="mt-1 truncate text-base font-semibold text-slate-900">
                                        {summary.value}
                                    </p>
                                    <p className="mt-0.5 truncate text-xs text-slate-400">
                                        {summary.detail}
                                    </p>
                                </div>
                            </section>
                        ))}
                    </div>

                    <section
                        aria-labelledby="cards-title"
                        className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_4px_18px_rgba(15,23,42,0.025)] sm:p-6"
                    >
                        <div className="mb-5">
                            <h2 id="cards-title" className="text-base font-semibold text-slate-900">
                                All cards
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                Activate or deactivate a card whenever you need to.
                            </p>
                        </div>
                        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                            {cards.map((card) => (
                                <article
                                    key={card.id}
                                    className="overflow-hidden rounded-2xl border border-slate-200"
                                >
                                    <div
                                        className={`relative overflow-hidden rounded-xl bg-linear-to-br ${card.gradient} p-5 text-white`}
                                    >
                                        <div className="absolute -top-12 -right-8 h-36 w-36 rounded-full border border-white/10" />
                                        <div className="absolute -top-6 -right-2 h-24 w-24 rounded-full border border-white/10" />
                                        <div className="relative flex items-start justify-between gap-3">
                                            <div>
                                                <p className="text-[10px] font-semibold tracking-[0.18em] text-white/60 uppercase">
                                                    Banking
                                                </p>
                                                <p className="mt-1 text-xs text-white/80">
                                                    {card.kind}
                                                </p>
                                            </div>
                                            <Icon name="cards" className="h-6 w-6 text-white/70" />
                                        </div>
                                        <p className="relative mt-8 text-lg tracking-[0.18em]">
                                            •••• •••• •••• {card.lastFour}
                                        </p>
                                        <div className="relative mt-5 flex items-end justify-between gap-3">
                                            <div>
                                                <p className="text-[9px] tracking-wider text-white/55 uppercase">
                                                    Cardholder
                                                </p>
                                                <p className="mt-1 text-xs font-medium tracking-wide">
                                                    Alex Morgan
                                                </p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-[9px] tracking-wider text-white/55 uppercase">
                                                    Expires
                                                </p>
                                                <p className="mt-1 text-xs font-medium">
                                                    {card.expiry}
                                                </p>
                                            </div>
                                            <span className="text-xs font-black tracking-wider italic">
                                                {card.network}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex flex-wrap items-center justify-between gap-3 p-4">
                                        <div className="flex items-center gap-2">
                                            <span
                                                className={`h-2 w-2 rounded-full ${
                                                    card.active ? 'bg-emerald-500' : 'bg-slate-400'
                                                }`}
                                            />
                                            <span
                                                className={`text-xs font-semibold ${
                                                    card.active
                                                        ? 'text-emerald-700'
                                                        : 'text-slate-500'
                                                }`}
                                            >
                                                {card.active ? 'Active' : 'Inactive'}
                                            </span>
                                            <span className="text-xs text-slate-400">
                                                · {card.name}
                                            </span>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => toggleCard(card.id)}
                                            aria-pressed={card.active}
                                            className={`inline-flex h-9 items-center justify-center rounded-lg px-3.5 text-xs font-semibold transition ${
                                                card.active
                                                    ? 'border border-slate-200 text-slate-700 hover:bg-slate-50'
                                                    : 'bg-violet-600 text-white hover:bg-violet-700'
                                            }`}
                                        >
                                            {card.active ? 'Deactivate card' : 'Activate card'}
                                        </button>
                                    </div>
                                    {card.creditLimit && (
                                        <div className="flex justify-between border-t border-slate-100 px-4 py-3 text-xs">
                                            <span className="text-slate-500">Credit limit</span>
                                            <span className="font-semibold text-slate-800">
                                                {formatCurrency(card.creditLimit)}
                                            </span>
                                        </div>
                                    )}
                                </article>
                            ))}
                        </div>
                        <p
                            aria-live="polite"
                            className="mt-4 min-h-5 text-sm font-medium text-violet-700"
                        >
                            {statusMessage}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-slate-400">
                            Demo only. Card status changes are local to this screen and do not
                            update a real card or bank account.
                        </p>
                    </section>

                    {creditCard && <SupplementaryCardManager creditCard={creditCard} />}
                </div>
            </main>
        </div>
    );
}
