import { useState } from 'react';
import { Link } from 'react-router';
import Icon from '../components/Icon';
import TransactionDetailsDialog from '../components/TransactionDetailsDialog';
import { formatTransactionAmount, transactions } from '../data/transactions';
import Header from '../components/Header';

const spendingData = [
    28, 54, 72, 43, 48, 126, 62, 57, 79, 38, 91, 104, 49, 66, 74, 143, 59, 42, 77, 84, 52, 118, 69,
    46, 98, 88, 63, 132, 75, 56,
];

function SpendingChart() {
    const width = 700;
    const height = 250;
    const left = 46;
    const right = 12;
    const top = 14;
    const bottom = 34;
    const chartWidth = width - left - right;
    const chartHeight = height - top - bottom;
    const maxSpend = 160;
    const points = spendingData.map((amount, index) => ({
        x: left + (index / (spendingData.length - 1)) * chartWidth,
        y: top + ((maxSpend - amount) / maxSpend) * chartHeight,
    }));
    const linePath = points
        .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`)
        .join(' ');
    const areaPath = `${linePath} L ${points[points.length - 1].x} ${height - bottom} L ${points[0].x} ${height - bottom} Z`;
    const dailyTotal = spendingData.reduce((total, amount) => total + amount, 0);
    const currency = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 2,
    });
    const xLabels = [
        { label: '30 days ago', position: 0 },
        { label: '20 days ago', position: 1 / 3 },
        { label: '10 days ago', position: 2 / 3 },
        { label: 'Today', position: 1 },
    ];

    return (
        <section
            aria-labelledby="spending-title"
            className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_4px_18px_rgba(15,23,42,0.025)] sm:p-6"
        >
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                    <h2 id="spending-title" className="text-base font-semibold text-slate-900">
                        Spending overview
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                        Your daily spending over the last 30 days
                    </p>
                </div>
                <div className="text-right">
                    <p className="text-xl font-semibold tracking-tight text-slate-900">
                        {currency.format(dailyTotal)}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">Total spent · demo data</p>
                </div>
            </div>

            <div className="mt-6 overflow-hidden">
                <svg
                    viewBox={`0 0 ${width} ${height}`}
                    role="img"
                    aria-label="Line chart showing daily spending in US dollars over the last 30 days"
                    className="h-55 w-full overflow-visible"
                    preserveAspectRatio="none"
                >
                    <defs>
                        <linearGradient id="spending-fill" x1="0" x2="0" y1="0" y2="1">
                            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.2" />
                            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
                        </linearGradient>
                    </defs>
                    {[0, 40, 80, 120, 160].map((tick) => {
                        const y = top + ((maxSpend - tick) / maxSpend) * chartHeight;
                        return (
                            <g key={tick}>
                                <line
                                    x1={left}
                                    x2={width - right}
                                    y1={y}
                                    y2={y}
                                    stroke="#e9edf4"
                                    strokeDasharray={tick === 0 ? undefined : '4 6'}
                                />
                                <text
                                    x={left - 10}
                                    y={y + 4}
                                    textAnchor="end"
                                    className="fill-slate-400 text-[11px]"
                                >
                                    ${tick}
                                </text>
                            </g>
                        );
                    })}
                    <path d={areaPath} fill="url(#spending-fill)" />
                    <path
                        d={linePath}
                        fill="none"
                        stroke="#7c3aed"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        vectorEffect="non-scaling-stroke"
                    />
                    {points
                        .filter((_, index) => index % 7 === 0 || index === points.length - 1)
                        .map((point) => (
                            <circle
                                key={point.x}
                                cx={point.x}
                                cy={point.y}
                                r="4"
                                fill="white"
                                stroke="#7c3aed"
                                strokeWidth="2"
                                vectorEffect="non-scaling-stroke"
                            />
                        ))}
                    {xLabels.map((label) => (
                        <text
                            key={label.label}
                            x={left + label.position * chartWidth}
                            y={height - 7}
                            textAnchor={
                                label.position === 0
                                    ? 'start'
                                    : label.position === 1
                                      ? 'end'
                                      : 'middle'
                            }
                            className="fill-slate-400 text-[11px]"
                        >
                            {label.label}
                        </text>
                    ))}
                </svg>
            </div>
        </section>
    );
}

function TransactionIcon({ icon, kind }) {
    return (
        <span
            className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${
                kind === 'income' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-600'
            }`}
        >
            <Icon name={icon} className="h-4.5 w-4.5" />
        </span>
    );
}

export default function HomePage() {
    const [selectedTransaction, setSelectedTransaction] = useState(null);    

    return (
        <div className="min-h-screen bg-[#f7f8fc] text-slate-900 lg:flex">
            <div className="min-w-0 flex-1">
               <Header /> 

                <main
                    id="overview"
                    className="mx-auto max-w-360 px-4 py-7 sm:px-7 sm:py-9 lg:px-10"
                >
                    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <p className="text-sm font-medium text-violet-700">
                                Tuesday, December 15
                            </p>
                            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950 sm:text-[30px]">
                                Good morning, Alex <span aria-hidden="true">👋</span>
                            </h1>
                            <p className="mt-1.5 text-sm text-slate-500">
                                Here&apos;s your financial overview.
                            </p>
                        </div>
                        <Link
                            to="transfer"
                            className="inline-flex h-11 items-center gap-2 rounded-xl bg-violet-600 px-4 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(124,58,237,0.18)] transition hover:bg-violet-700"
                        >
                            <Icon name="plus" className="h-4 w-4" />
                            New transfer
                        </Link>
                    </div>

                    <div className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        <section className="relative overflow-hidden rounded-2xl bg-[#201b31] p-5 text-white shadow-[0_10px_28px_rgba(39,29,60,0.14)] sm:col-span-2 sm:p-6">
                            <div className="absolute -top-20 -right-10 h-56 w-56 rounded-full bg-violet-500/20 blur-3xl" />
                            <div className="relative flex flex-wrap items-start justify-between gap-3">
                                <div>
                                    <p className="text-sm text-violet-200/80">
                                        Total account balance
                                    </p>
                                    <p className="mt-2 text-3xl font-semibold tracking-tight sm:text-[38px]">
                                        $24,680.50
                                    </p>
                                    <div className="mt-4 flex items-center gap-2 text-xs text-slate-300">
                                        <span className="grid h-6 w-6 place-items-center rounded-md bg-white/10">
                                            <Icon name="bank" className="h-3.5 w-3.5" />
                                        </span>
                                        Primary account <span className="text-slate-500">·</span>{' '}
                                        •••• 4829
                                    </div>
                                </div>
                                <span className="rounded-full border border-white/10 bg-white/[0.07] px-2.5 py-1 text-[10px] font-medium text-violet-100">
                                    Demo data
                                </span>
                            </div>
                            <div className="relative mt-7 flex flex-wrap gap-3">
                                <Link
                                    to="/transfer"
                                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-white px-3.5 text-xs font-semibold text-violet-800 transition hover:bg-violet-50"
                                >
                                    <Icon name="arrowUp" className="h-4 w-4" />
                                    Transfer
                                </Link>
                                <Link
                                    to="/cards"
                                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/15 bg-white/6 px-3.5 text-xs font-semibold text-white transition hover:bg-white/10"
                                >
                                    <Icon name="cards" className="h-4 w-4" />
                                    View card
                                </Link>
                            </div>
                        </section>

                        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_4px_18px_rgba(15,23,42,0.025)]">
                            <div className="flex items-center justify-between">
                                <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-50 text-emerald-600">
                                    <Icon name="arrowDown" />
                                </span>
                                <span className="text-xs font-medium text-emerald-600">
                                    This month
                                </span>
                            </div>
                            <p className="mt-5 text-sm text-slate-500">Money in</p>
                            <p className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
                                $4,250.00
                            </p>
                            <p className="mt-1 text-xs text-slate-400">Across all accounts</p>
                        </section>

                        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_4px_18px_rgba(15,23,42,0.025)]">
                            <div className="flex items-center justify-between">
                                <span className="grid h-10 w-10 place-items-center rounded-xl bg-rose-50 text-rose-500">
                                    <Icon name="arrowUp" />
                                </span>
                                <span className="text-xs font-medium text-slate-500">
                                    This month
                                </span>
                            </div>
                            <p className="mt-5 text-sm text-slate-500">Money out</p>
                            <p className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
                                $2,193.00
                            </p>
                            <p className="mt-1 text-xs text-slate-400">Last 30 days</p>
                        </section>
                    </div>

                    <div className="mb-5 grid gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(300px,0.85fr)]">
                        <SpendingChart />

                        <section
                            id="cards"
                            aria-labelledby="card-title"
                            className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_4px_18px_rgba(15,23,42,0.025)] sm:p-6"
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <h2
                                        id="card-title"
                                        className="text-base font-semibold text-slate-900"
                                    >
                                        My card
                                    </h2>
                                    <p className="mt-1 text-sm text-slate-500">
                                        Your everyday debit card
                                    </p>
                                </div>
                                <Link
                                    to="/cards"
                                    aria-label="View card details"
                                    className="grid h-9 w-9 place-items-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                                >
                                    <Icon name="arrowRight" className="h-4 w-4" />
                                </Link>
                            </div>
                            <div className="mt-5 overflow-hidden rounded-2xl bg-linear-to-br from-[#32274d] via-[#241d36] to-[#17151f] p-5 text-white shadow-lg">
                                <div className="flex items-start justify-between">
                                    <span className="text-xs font-medium tracking-wide text-violet-100">
                                        BANKING DEBIT
                                    </span>
                                    <Icon name="bank" className="h-5 w-5 text-violet-200" />
                                </div>
                                <div className="mt-8 text-lg tracking-[0.18em]">
                                    •••• •••• •••• 4829
                                </div>
                                <div className="mt-5 flex items-end justify-between">
                                    <span className="text-[10px] tracking-wider text-slate-400 uppercase">
                                        Alex Morgan
                                    </span>
                                    <span className="text-xs font-semibold text-white italic">
                                        VISA
                                    </span>
                                </div>
                            </div>
                            <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
                                <span className="flex items-center gap-2 text-xs font-medium text-slate-600">
                                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                                    Card is active
                                </span>
                                <Link
                                    to="/cards"
                                    className="text-xs font-semibold text-violet-700 hover:text-violet-800"
                                >
                                    Manage
                                </Link>
                            </div>
                        </section>
                    </div>

                    <div className="grid gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(300px,0.85fr)]">
                        <section
                            id="transactions"
                            aria-labelledby="transactions-title"
                            className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_4px_18px_rgba(15,23,42,0.025)] sm:p-6"
                        >
                            <div className="mb-4 flex items-center justify-between gap-3">
                                <div>
                                    <h2
                                        id="transactions-title"
                                        className="text-base font-semibold text-slate-900"
                                    >
                                        Recent transactions
                                    </h2>
                                    <p className="mt-1 text-sm text-slate-500">
                                        Your latest account activity
                                    </p>
                                </div>
                                <Link
                                    to="/transactions"
                                    className="text-xs font-semibold whitespace-nowrap text-violet-700 hover:text-violet-800"
                                >
                                    View all <span aria-hidden="true">→</span>
                                </Link>
                            </div>
                            <div className="divide-y divide-slate-100">
                                {transactions.slice(0, 4).map((transaction) => (
                                    <button
                                        key={transaction.id}
                                        type="button"
                                        onClick={() => setSelectedTransaction(transaction)}
                                        aria-label={`View details for ${transaction.name}`}
                                        className="flex w-full items-center gap-3 py-3.5 text-left transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-violet-500"
                                    >
                                        <TransactionIcon
                                            icon={transaction.icon}
                                            kind={transaction.kind}
                                        />
                                        <div className="min-w-0 flex-1">
                                            <p className="truncate text-sm font-medium text-slate-800">
                                                {transaction.name}
                                            </p>
                                            <p className="mt-1 text-xs text-slate-400">
                                                {transaction.category}{' '}
                                                <span className="mx-1">·</span>
                                                {transaction.date}
                                                <span className="mx-1">·</span>
                                                {transaction.time}
                                            </p>
                                        </div>
                                        <p
                                            className={`shrink-0 text-sm font-semibold ${
                                                transaction.kind === 'income'
                                                    ? 'text-emerald-600'
                                                    : 'text-slate-800'
                                            }`}
                                        >
                                            {formatTransactionAmount(transaction.amount)}
                                        </p>
                                    </button>
                                ))}
                            </div>
                        </section>

                        <div className="space-y-5">
                            <section
                                id="transfer"
                                aria-labelledby="services-title"
                                className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_4px_18px_rgba(15,23,42,0.025)] sm:p-6"
                            >
                                <h2
                                    id="services-title"
                                    className="text-base font-semibold text-slate-900"
                                >
                                    Quick services
                                </h2>
                                <p className="mt-1 text-sm text-slate-500">
                                    Everyday banking, right here
                                </p>
                                <div className="mt-4 grid grid-cols-2 gap-3">
                                    {[
                                        {
                                            label: 'Transfer money',
                                            icon: 'transfer',
                                            to: '/transfer',
                                        },
                                        { label: 'Pay a bill', icon: 'payments', to: '/payments' },
                                        { label: 'Card controls', icon: 'cards', to: '/cards' },
                                        {
                                            label: 'Statements',
                                            icon: 'transactions',
                                            to: '/profile',
                                        },
                                    ].map((service) => {
                                        const ServiceLink = service.to ? Link : 'a';
                                        const serviceLinkProps = service.to
                                            ? { to: service.to }
                                            : { href: service.href };

                                        return (
                                            <ServiceLink
                                                key={service.label}
                                                {...serviceLinkProps}
                                                className="group rounded-xl border border-slate-200 p-3 transition hover:border-violet-200 hover:bg-violet-50/60"
                                            >
                                                <span className="grid h-9 w-9 place-items-center rounded-lg bg-violet-50 text-violet-700 transition group-hover:bg-white">
                                                    <Icon
                                                        name={service.icon}
                                                        className="h-4.5 w-4.5"
                                                    />
                                                </span>
                                                <span className="mt-3 block text-xs leading-4 font-semibold text-slate-700">
                                                    {service.label}
                                                </span>
                                            </ServiceLink>
                                        );
                                    })}
                                </div>
                            </section>

                            <section
                                id="bills"
                                aria-labelledby="bills-title"
                                className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_4px_18px_rgba(15,23,42,0.025)] sm:p-6"
                            >
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h2
                                            id="bills-title"
                                            className="text-base font-semibold text-slate-900"
                                        >
                                            Upcoming bills
                                        </h2>
                                        <p className="mt-1 text-sm text-slate-500">
                                            Stay on top of payments
                                        </p>
                                    </div>
                                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-amber-50 text-amber-600">
                                        <Icon name="payments" className="h-4.5 w-4.5" />
                                    </span>
                                </div>
                                <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 p-3.5">
                                    <div>
                                        <p className="text-sm font-medium text-slate-800">
                                            Home internet
                                        </p>
                                        <p className="mt-1 text-xs text-slate-500">
                                            Due Jan 5, 2027
                                        </p>
                                    </div>
                                    <p className="text-sm font-semibold text-slate-800">$54.99</p>
                                </div>
                                <Link
                                    to="/payments"
                                    className="mt-3 flex items-center justify-between px-1 text-xs font-semibold text-violet-700 hover:text-violet-800"
                                >
                                    View payments <Icon name="arrowRight" className="h-4 w-4" />
                                </Link>
                            </section>
                        </div>
                    </div>
                    <p className="mt-7 text-center text-xs text-slate-400">
                        Demo account · Sample figures shown for illustration
                    </p>
                </main>
                <TransactionDetailsDialog
                    transaction={selectedTransaction}
                    onClose={() => setSelectedTransaction(null)}
                />
            </div>
        </div>
    );
}
