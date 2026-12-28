import { useState } from 'react';
import { Link } from 'react-router';
import { NavigationLinks } from '../components/BankingSidebar';
import Brand from '../components/Brand';
import BrandMark from '../components/BrandMark';
import Icon from '../components/Icon';

const initialBills = [
    {
        id: 'home-internet',
        name: 'Home internet',
        category: 'Internet',
        description: 'Monthly home internet service',
        amount: 54.99,
        dueDate: '2027-01-05',
        frequency: 'Monthly',
        account: 'Account ending in 1842',
        status: 'upcoming',
        icon: 'payments',
    },
    {
        id: 'city-electric',
        name: 'City Electric',
        category: 'Utilities',
        description: 'Monthly electricity bill',
        amount: 86.42,
        dueDate: '2027-01-08',
        frequency: 'Monthly',
        account: 'Customer ending in 0721',
        status: 'upcoming',
        icon: 'bank',
    },
    {
        id: 'water-service',
        name: 'Water service',
        category: 'Utilities',
        description: 'Water and wastewater service',
        amount: 32.8,
        dueDate: '2027-01-12',
        frequency: 'Monthly',
        account: 'Customer ending in 5096',
        status: 'upcoming',
        icon: 'bank',
    },
    {
        id: 'cloud-music-bill',
        name: 'Cloud Music',
        category: 'Subscriptions',
        description: 'Monthly music subscription',
        amount: 9.99,
        dueDate: '2026-12-12',
        frequency: 'Monthly',
        account: 'Account ending in 3104',
        status: 'paid',
        icon: 'music',
    },
];

const formatCurrency = (amount) =>
    amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' });

const emptyBillDraft = {
    name: '',
    category: 'Utilities',
    amount: '',
    dueDate: '',
    frequency: 'One-time',
    description: '',
};

function getLocalDateInputValue(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

function getMinimumDueDateValue() {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    return getLocalDateInputValue(date);
}

function formatDueDate(dueDate) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dueDate);
    if (!match) return dueDate;

    const [, year, month, day] = match;
    return new Date(Number(year), Number(month) - 1, Number(day)).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    });
}

export default function PaymentPage() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [bills, setBills] = useState(initialBills);
    const [activeFilter, setActiveFilter] = useState('upcoming');
    const [search, setSearch] = useState('');
    const [selectedBill, setSelectedBill] = useState(null);
    const [statusMessage, setStatusMessage] = useState('');
    const [isAddBillOpen, setIsAddBillOpen] = useState(false);
    const [minimumDueDateValue, setMinimumDueDateValue] = useState('');
    const [editingBillId, setEditingBillId] = useState(null);
    const [newBill, setNewBill] = useState(emptyBillDraft);

    const upcomingBills = bills.filter((bill) => bill.status === 'upcoming');
    const paidBills = bills.filter((bill) => bill.status === 'paid');
    const upcomingTotal = upcomingBills.reduce((total, bill) => total + bill.amount, 0);
    const paidTotal = paidBills.reduce((total, bill) => total + bill.amount, 0);
    const normalizedSearch = search.trim().toLowerCase();
    const visibleBills = bills.filter((bill) => {
        const matchesFilter = activeFilter === 'all' || bill.status === activeFilter;
        const matchesSearch =
            !normalizedSearch ||
            `${bill.name} ${bill.category} ${bill.description} ${formatDueDate(bill.dueDate)}`
                .toLowerCase()
                .includes(normalizedSearch);

        return matchesFilter && matchesSearch;
    });

    function confirmPayment() {
        if (!selectedBill || selectedBill.status !== 'upcoming') return;

        setBills((currentBills) =>
            currentBills.map((bill) =>
                bill.id === selectedBill.id ? { ...bill, status: 'paid' } : bill,
            ),
        );
        setStatusMessage(
            `Demo payment for ${selectedBill.name} recorded. No funds were transferred.`,
        );
        setSelectedBill(null);
    }

    function saveBill(event) {
        event.preventDefault();

        const amount = Number(newBill.amount);
        const name = newBill.name.trim();
        const earliestDueDate = getMinimumDueDateValue();
        setMinimumDueDateValue(earliestDueDate);
        if (
            !name ||
            !Number.isFinite(amount) ||
            amount <= 0 ||
            !newBill.dueDate ||
            newBill.dueDate < earliestDueDate
        ) {
            setStatusMessage('Enter a bill name, a positive amount, and a future due date.');
            return;
        }

        const billDetails = {
            name,
            category: newBill.category,
            description: newBill.description.trim() || `${newBill.frequency} bill`,
            amount,
            dueDate: newBill.dueDate,
            frequency: newBill.frequency,
        };

        if (editingBillId) {
            setBills((currentBills) =>
                currentBills.map((bill) =>
                    bill.id === editingBillId ? { ...bill, ...billDetails } : bill,
                ),
            );
            setStatusMessage(`${name} was updated.`);
        } else {
            setBills((currentBills) => [
                {
                    id: `manual-bill-${Date.now()}`,
                    ...billDetails,
                    account: '',
                    status: 'upcoming',
                    icon: 'payments',
                },
                ...currentBills,
            ]);
            setStatusMessage(`${name} was added to your upcoming bills.`);
        }

        setActiveFilter('upcoming');
        setSearch('');
        setNewBill(emptyBillDraft);
        setEditingBillId(null);
        setIsAddBillOpen(false);
    }

    function editBill(bill) {
        if (bill.status !== 'upcoming') return;

        setEditingBillId(bill.id);
        setNewBill({
            name: bill.name,
            category: bill.category,
            amount: String(bill.amount),
            dueDate: bill.dueDate,
            frequency: bill.frequency,
            description: bill.description,
        });
        setMinimumDueDateValue(getMinimumDueDateValue());
        setStatusMessage('');
        setIsAddBillOpen(true);
    }

    function removeBill(bill) {
        setBills((currentBills) =>
            currentBills.filter((currentBill) => currentBill.id !== bill.id),
        );
        if (editingBillId === bill.id) {
            setIsAddBillOpen(false);
            setEditingBillId(null);
            setNewBill(emptyBillDraft);
        }
        setStatusMessage(`${bill.name} was removed from your bills.`);
    }

    return (
        <div className="min-h-screen bg-[#f7f8fc] text-slate-900 lg:flex">
            <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 sm:py-10 lg:px-10">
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
                            <p className="text-sm font-medium text-violet-700">
                                Payments and bills
                            </p>
                            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950 sm:text-[30px]">
                                Pay a bill
                            </h1>
                            <p className="mt-1.5 text-sm text-slate-500">
                                Review upcoming bills and manage demo payments.
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700">
                                Demo account
                            </span>
                            <button
                                type="button"
                                onClick={() => {
                                    setStatusMessage('');
                                    setEditingBillId(null);
                                    setNewBill(emptyBillDraft);
                                    setMinimumDueDateValue(getMinimumDueDateValue());
                                    setIsAddBillOpen(true);
                                }}
                                aria-expanded={isAddBillOpen}
                                aria-controls="add-bill-form"
                                className="inline-flex h-10 items-center justify-center rounded-xl bg-violet-600 px-4 text-sm font-semibold text-white transition hover:bg-violet-700"
                            >
                                Add bill
                            </button>
                        </div>
                    </div>

                    {isAddBillOpen && (
                        <section
                            id="add-bill-form"
                            aria-labelledby="add-bill-title"
                            className="mb-5 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_4px_18px_rgba(15,23,42,0.025)] sm:p-6"
                        >
                            <div className="mb-5">
                                <h2
                                    id="add-bill-title"
                                    className="text-base font-semibold text-slate-900"
                                >
                                    {editingBillId ? 'Edit bill' : 'Add a future bill'}
                                </h2>
                                <p className="mt-1 text-sm text-slate-500">
                                    {editingBillId
                                        ? 'Update the details for this upcoming bill.'
                                        : 'Add a bill to this demo account. It will appear in your upcoming bills.'}
                                </p>
                            </div>
                            <form onSubmit={saveBill}>
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <label className="grid gap-1.5 text-sm font-medium text-slate-700">
                                        Bill name
                                        <input
                                            required
                                            maxLength={60}
                                            value={newBill.name}
                                            onChange={(event) =>
                                                setNewBill((bill) => ({
                                                    ...bill,
                                                    name: event.target.value,
                                                }))
                                            }
                                            placeholder="e.g. Rent"
                                            className="h-10 rounded-lg border border-slate-200 px-3 font-normal outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
                                        />
                                    </label>
                                    <label className="grid gap-1.5 text-sm font-medium text-slate-700">
                                        Category
                                        <select
                                            value={newBill.category}
                                            onChange={(event) =>
                                                setNewBill((bill) => ({
                                                    ...bill,
                                                    category: event.target.value,
                                                }))
                                            }
                                            className="h-10 rounded-lg border border-slate-200 bg-white px-3 font-normal outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
                                        >
                                            <option>Utilities</option>
                                            <option>Internet</option>
                                            <option>Subscriptions</option>
                                            <option>Other</option>
                                        </select>
                                    </label>
                                    <label className="grid gap-1.5 text-sm font-medium text-slate-700">
                                        Amount (USD)
                                        <input
                                            required
                                            type="number"
                                            min="0.01"
                                            step="0.01"
                                            value={newBill.amount}
                                            onChange={(event) =>
                                                setNewBill((bill) => ({
                                                    ...bill,
                                                    amount: event.target.value,
                                                }))
                                            }
                                            placeholder="0.00"
                                            className="h-10 rounded-lg border border-slate-200 px-3 font-normal outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
                                        />
                                    </label>
                                    <label className="grid gap-1.5 text-sm font-medium text-slate-700">
                                        Due date
                                        <input
                                            required
                                            type="date"
                                            min={minimumDueDateValue}
                                            value={newBill.dueDate}
                                            onChange={(event) =>
                                                setNewBill((bill) => ({
                                                    ...bill,
                                                    dueDate: event.target.value,
                                                }))
                                            }
                                            className="h-10 rounded-lg border border-slate-200 px-3 font-normal outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
                                        />
                                    </label>
                                    <label className="grid gap-1.5 text-sm font-medium text-slate-700">
                                        Frequency
                                        <select
                                            value={newBill.frequency}
                                            onChange={(event) =>
                                                setNewBill((bill) => ({
                                                    ...bill,
                                                    frequency: event.target.value,
                                                }))
                                            }
                                            className="h-10 rounded-lg border border-slate-200 bg-white px-3 font-normal outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
                                        >
                                            <option>One-time</option>
                                            <option>Monthly</option>
                                            <option>Quarterly</option>
                                            <option>Yearly</option>
                                        </select>
                                    </label>
                                    <label className="grid gap-1.5 text-sm font-medium text-slate-700">
                                        Description (optional)
                                        <input
                                            maxLength={100}
                                            value={newBill.description}
                                            onChange={(event) =>
                                                setNewBill((bill) => ({
                                                    ...bill,
                                                    description: event.target.value,
                                                }))
                                            }
                                            placeholder="Add a note"
                                            className="h-10 rounded-lg border border-slate-200 px-3 font-normal outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
                                        />
                                    </label>
                                </div>
                                <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsAddBillOpen(false);
                                            setEditingBillId(null);
                                        }}
                                        className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-200 px-4 text-sm font-medium text-slate-700 hover:bg-slate-50"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="inline-flex h-10 items-center justify-center rounded-lg bg-violet-600 px-4 text-sm font-semibold text-white transition hover:bg-violet-700"
                                    >
                                        {editingBillId ? 'Save changes' : 'Save bill'}
                                    </button>
                                </div>
                            </form>
                        </section>
                    )}

                    <div className="mb-5 grid gap-4 sm:grid-cols-3">
                        {[
                            {
                                label: 'Upcoming bills',
                                value: upcomingBills.length,
                                detail: `${formatCurrency(upcomingTotal)} due`,
                                icon: 'payments',
                                color: 'bg-amber-50 text-amber-600',
                            },
                            {
                                label: 'Paid bills',
                                value: paidBills.length,
                                detail: `${formatCurrency(paidTotal)} in demo payments`,
                                icon: 'income',
                                color: 'bg-emerald-50 text-emerald-600',
                            },
                            {
                                label: 'Pay from',
                                value: 'Primary account',
                                detail: 'Checking · •••• 4829',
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
                        aria-labelledby="bills-title"
                        className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_4px_18px_rgba(15,23,42,0.025)]"
                    >
                        <div className="border-b border-slate-100 p-5 sm:p-6">
                            <div className="flex flex-wrap items-start justify-between gap-3">
                                <div>
                                    <h2
                                        id="bills-title"
                                        className="text-base font-semibold text-slate-900"
                                    >
                                        Your bills
                                    </h2>
                                    <p className="mt-1 text-sm text-slate-500">
                                        Upcoming and previously paid bills
                                    </p>
                                </div>
                                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-slate-600 uppercase">
                                    {visibleBills.length} shown
                                </span>
                            </div>

                            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                                <div
                                    role="group"
                                    aria-label="Filter bills"
                                    className="flex h-10 rounded-xl border border-slate-200 p-1"
                                >
                                    {[
                                        { value: 'upcoming', label: 'Upcoming' },
                                        { value: 'paid', label: 'Paid' },
                                        { value: 'all', label: 'All bills' },
                                    ].map((filter) => (
                                        <button
                                            key={filter.value}
                                            type="button"
                                            aria-pressed={activeFilter === filter.value}
                                            onClick={() => setActiveFilter(filter.value)}
                                            className={`rounded-lg px-3 text-xs font-medium transition ${
                                                activeFilter === filter.value
                                                    ? 'bg-violet-50 text-violet-700'
                                                    : 'text-slate-500 hover:bg-slate-50'
                                            }`}
                                        >
                                            {filter.label}
                                        </button>
                                    ))}
                                </div>
                                <label className="flex h-10 min-w-55 items-center gap-2 rounded-xl border border-slate-200 px-3 text-slate-400 focus-within:border-violet-400 focus-within:ring-4 focus-within:ring-violet-100">
                                    <Icon name="search" className="h-4 w-4" />
                                    <span className="sr-only">Search bills</span>
                                    <input
                                        type="search"
                                        value={search}
                                        onChange={(event) => setSearch(event.target.value)}
                                        placeholder="Search bills..."
                                        className="min-w-0 flex-1 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                                    />
                                </label>
                            </div>
                        </div>

                        <div className="divide-y divide-slate-100">
                            {visibleBills.map((bill) => (
                                <article
                                    key={bill.id}
                                    className="flex flex-wrap items-center gap-3 px-5 py-4 sm:gap-4 sm:px-6"
                                >
                                    <span
                                        className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${
                                            bill.status === 'paid'
                                                ? 'bg-emerald-50 text-emerald-600'
                                                : 'bg-amber-50 text-amber-600'
                                        }`}
                                    >
                                        <Icon name={bill.icon} className="h-5 w-5" />
                                    </span>
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm font-semibold text-slate-800">
                                            {bill.name}
                                        </p>
                                        <p className="mt-1 truncate text-xs text-slate-500">
                                            {bill.description}
                                            <span className="mx-1.5 text-slate-300">·</span>
                                            {bill.category}
                                        </p>
                                    </div>
                                    <div className="min-w-25 text-sm">
                                        <p className="text-xs text-slate-400">
                                            {bill.status === 'paid' ? 'Paid' : 'Due'}
                                        </p>
                                        <p className="mt-1 font-medium text-slate-700">
                                            {formatDueDate(bill.dueDate)}
                                        </p>
                                    </div>
                                    <div className="w-24 text-right">
                                        <p className="text-sm font-semibold text-slate-900">
                                            {formatCurrency(bill.amount)}
                                        </p>
                                        <p className="mt-1 text-[11px] text-slate-400">
                                            {bill.status === 'paid' ? 'Demo paid' : bill.frequency}
                                        </p>
                                    </div>
                                    <div className="ml-auto flex flex-wrap items-center justify-end gap-2 sm:ml-0">
                                        {bill.status === 'upcoming' ? (
                                            <button
                                                type="button"
                                                onClick={() => setSelectedBill(bill)}
                                                className="inline-flex h-9 items-center justify-center rounded-lg bg-violet-600 px-3.5 text-xs font-semibold text-white transition hover:bg-violet-700"
                                            >
                                                Pay bill
                                            </button>
                                        ) : (
                                            <span className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-emerald-50 px-3 text-xs font-semibold text-emerald-700">
                                                <Icon name="shield" className="h-3.5 w-3.5" />
                                                Paid
                                            </span>
                                        )}
                                        {bill.status === 'upcoming' && (
                                            <button
                                                type="button"
                                                onClick={() => editBill(bill)}
                                                className="inline-flex h-9 items-center justify-center rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                                            >
                                                Edit
                                            </button>
                                        )}
                                        <button
                                            type="button"
                                            onClick={() => removeBill(bill)}
                                            aria-label={`Remove ${bill.name}`}
                                            className="inline-flex h-9 items-center justify-center rounded-lg border border-rose-200 px-3 text-xs font-semibold text-rose-700 transition hover:bg-rose-50"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </article>
                            ))}

                            {visibleBills.length === 0 && (
                                <div className="px-5 py-12 text-center sm:px-6">
                                    <h3 className="text-sm font-semibold text-slate-800">
                                        No bills found
                                    </h3>
                                    <p className="mt-1 text-sm text-slate-500">
                                        Try another search or choose a different filter.
                                    </p>
                                </div>
                            )}
                        </div>
                    </section>

                    <p
                        aria-live="polite"
                        className="mt-4 min-h-5 text-sm font-medium text-violet-700"
                    >
                        {statusMessage}
                    </p>
                    <p className="mt-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-900">
                        Demo payments only. Confirming a bill changes its status in this screen; no
                        money is sent and no bank account is contacted.
                    </p>
                </div>
            </main>

            {selectedBill && (
                <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-slate-950/45 p-4 backdrop-blur-[2px]">
                    <section
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="payment-review-title"
                        onKeyDown={(event) => {
                            if (event.key === 'Escape') setSelectedBill(null);
                        }}
                        className="my-auto w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl sm:p-7"
                    >
                        <div className="flex items-start justify-between gap-4">
                            <div>
                                <p className="text-sm font-medium text-violet-700">Demo payment</p>
                                <h2
                                    id="payment-review-title"
                                    className="mt-1 text-xl font-semibold text-slate-900"
                                >
                                    Review bill payment
                                </h2>
                            </div>
                            <button
                                type="button"
                                autoFocus
                                onClick={() => setSelectedBill(null)}
                                aria-label="Close payment review"
                                className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
                            >
                                <span aria-hidden="true" className="text-2xl leading-none">
                                    ×
                                </span>
                            </button>
                        </div>
                        <dl className="mt-6 divide-y divide-slate-100 rounded-xl border border-slate-200 px-4">
                            <div className="flex justify-between gap-4 py-3.5 text-sm">
                                <dt className="text-slate-500">Biller</dt>
                                <dd className="text-right font-medium text-slate-800">
                                    {selectedBill.name}
                                </dd>
                            </div>
                            {selectedBill.account && (
                                <div className="flex justify-between gap-4 py-3.5 text-sm">
                                    <dt className="text-slate-500">Bill account</dt>
                                    <dd className="text-right font-medium text-slate-800">
                                        {selectedBill.account}
                                    </dd>
                                </div>
                            )}
                            <div className="flex justify-between gap-4 py-3.5 text-sm">
                                <dt className="text-slate-500">Pay from</dt>
                                <dd className="text-right font-medium text-slate-800">
                                    Primary checking · •••• 4829
                                </dd>
                            </div>
                            <div className="flex justify-between gap-4 py-3.5 text-sm">
                                <dt className="text-slate-500">Amount</dt>
                                <dd className="font-semibold text-slate-900">
                                    {formatCurrency(selectedBill.amount)}
                                </dd>
                            </div>
                        </dl>
                        <p className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-900">
                            This is a demo. Confirming will not send money or contact your bank.
                        </p>
                        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                            <button
                                type="button"
                                onClick={() => setSelectedBill(null)}
                                className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-200 px-4 text-sm font-medium text-slate-700 hover:bg-slate-50"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={confirmPayment}
                                className="inline-flex h-10 items-center justify-center rounded-lg bg-violet-600 px-4 text-sm font-semibold text-white hover:bg-violet-700"
                            >
                                Confirm demo payment
                            </button>
                        </div>
                    </section>
                </div>
            )}
        </div>
    );
}
