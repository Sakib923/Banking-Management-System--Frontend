import Icon from './Icon';
import { formatTransactionAmount } from '../data/transactions';

export default function TransactionDetailsDialog({ transaction, onClose }) {
    if (!transaction) return null;

    return (
        <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-slate-950/45 p-4 backdrop-blur-[2px]">
            <section
                role="dialog"
                aria-modal="true"
                aria-labelledby="transaction-detail-title"
                onKeyDown={(event) => {
                    if (event.key === 'Escape') onClose();
                }}
                className="my-auto w-full max-w-lg rounded-2xl bg-white p-5 shadow-2xl sm:p-7"
            >
                <div className="flex items-start justify-between gap-4">
                    <div className="flex min-w-0 items-center gap-3">
                        <span
                            className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${
                                transaction.kind === 'income'
                                    ? 'bg-emerald-50 text-emerald-600'
                                    : 'bg-slate-100 text-slate-600'
                            }`}
                        >
                            <Icon name={transaction.icon} className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                            <h2
                                id="transaction-detail-title"
                                className="truncate text-lg font-semibold text-slate-900"
                            >
                                {transaction.name}
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">{transaction.category}</p>
                        </div>
                    </div>
                    <button
                        type="button"
                        autoFocus
                        onClick={onClose}
                        aria-label="Close transaction details"
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
                    >
                        <span aria-hidden="true" className="text-2xl leading-none">
                            ×
                        </span>
                    </button>
                </div>

                <p
                    className={`mt-7 text-center text-3xl font-semibold tracking-tight ${
                        transaction.kind === 'income' ? 'text-emerald-600' : 'text-slate-900'
                    }`}
                >
                    {formatTransactionAmount(transaction.amount)}
                </p>
                <p className="mt-1 text-center text-xs text-slate-400">{transaction.status}</p>

                <dl className="mt-7 divide-y divide-slate-100 rounded-xl border border-slate-200 px-4">
                    <div className="flex justify-between gap-4 py-3.5 text-sm">
                        <dt className="text-slate-500">Description</dt>
                        <dd className="max-w-[65%] text-right font-medium text-slate-800">
                            {transaction.description}
                        </dd>
                    </div>
                    <div className="flex justify-between gap-4 py-3.5 text-sm">
                        <dt className="text-slate-500">Date and time</dt>
                        <dd className="text-right font-medium text-slate-800">
                            {transaction.date}, {transaction.time}
                        </dd>
                    </div>
                    <div className="flex justify-between gap-4 py-3.5 text-sm">
                        <dt className="text-slate-500">{transaction.counterpartyLabel}</dt>
                        <dd className="max-w-[65%] text-right font-medium text-slate-800">
                            {transaction.counterparty}
                        </dd>
                    </div>
                    <div className="flex justify-between gap-4 py-3.5 text-sm">
                        <dt className="text-slate-500">Account</dt>
                        <dd className="max-w-[65%] text-right font-medium text-slate-800">
                            {transaction.account}
                        </dd>
                    </div>
                    <div className="flex justify-between gap-4 py-3.5 text-sm">
                        <dt className="text-slate-500">Reference</dt>
                        <dd className="font-medium text-slate-800">{transaction.reference}</dd>
                    </div>
                </dl>

                <p className="mt-4 text-center text-xs text-slate-400">Demo transaction details</p>
            </section>
        </div>
    );
}
