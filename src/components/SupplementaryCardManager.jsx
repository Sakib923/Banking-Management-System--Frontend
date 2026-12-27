import { useState } from 'react';
import Icon from './Icon';

const minimumLimit = 100;
const limitStep = 50;

const formatCurrency = (amount) =>
    amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' });

export default function SupplementaryCardManager({ creditCard }) {
    const [applications, setApplications] = useState([]);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingApplicationId, setEditingApplicationId] = useState(null);
    const [cardholder, setCardholder] = useState('');
    const [relationship, setRelationship] = useState('');
    const [requestedLimit, setRequestedLimit] = useState('1000');
    const [statusMessage, setStatusMessage] = useState('');

    const pendingLimit = applications.reduce(
        (total, application) => total + application.requestedLimit,
        0,
    );
    const availableToAllocate =
        Math.floor(Math.max(0, creditCard.creditLimit - pendingLimit) / limitStep) * limitStep;
    const editingApplication = applications.find(
        (application) => application.id === editingApplicationId,
    );
    const formMaximum = availableToAllocate + (editingApplication?.requestedLimit || 0);

    function openNewApplication() {
        setEditingApplicationId(null);
        setCardholder('');
        setRelationship('');
        setRequestedLimit(String(Math.min(1000, availableToAllocate)));
        setIsFormOpen(true);
        setStatusMessage('');
    }

    function openEditApplication(application) {
        setEditingApplicationId(application.id);
        setCardholder(application.cardholder);
        setRelationship(application.relationship);
        setRequestedLimit(String(application.requestedLimit));
        setIsFormOpen(true);
        setStatusMessage('');
    }

    function closeForm() {
        setIsFormOpen(false);
        setEditingApplicationId(null);
    }

    function handleSubmit(event) {
        event.preventDefault();
        const limit = Number(requestedLimit);

        if (
            !cardholder.trim() ||
            !relationship ||
            !Number.isFinite(limit) ||
            limit < minimumLimit ||
            limit > formMaximum
        ) {
            return;
        }

        if (editingApplicationId) {
            setApplications((currentApplications) =>
                currentApplications.map((application) =>
                    application.id === editingApplicationId
                        ? {
                              ...application,
                              cardholder: cardholder.trim(),
                              relationship,
                              requestedLimit: limit,
                          }
                        : application,
                ),
            );
            setStatusMessage('Supplementary card application updated.');
        } else {
            setApplications((currentApplications) => [
                ...currentApplications,
                {
                    id: `${Date.now()}`,
                    cardholder: cardholder.trim(),
                    relationship,
                    requestedLimit: limit,
                    status: 'Pending review',
                },
            ]);
            setStatusMessage('Supplementary card application submitted for review.');
        }

        closeForm();
    }

    function cancelApplication(application) {
        setApplications((currentApplications) =>
            currentApplications.filter((item) => item.id !== application.id),
        );
        setStatusMessage(`Application for ${application.cardholder} cancelled.`);
    }

    return (
        <section
            aria-labelledby="supplementary-cards-title"
            className="mt-7 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_4px_18px_rgba(15,23,42,0.025)] sm:p-6"
        >
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                    <p className="text-sm font-medium text-violet-700">
                        Linked to your credit account
                    </p>
                    <h2
                        id="supplementary-cards-title"
                        className="mt-1 text-lg font-semibold text-slate-900"
                    >
                        Supplementary credit cards
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                        Request a card for another person and set its spending limit.
                    </p>
                </div>
                <button
                    type="button"
                    disabled={availableToAllocate < minimumLimit}
                    onClick={openNewApplication}
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <Icon name="plus" className="h-4 w-4" />
                    Apply for supplementary card
                </button>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-xl bg-slate-50 p-4">
                    <p className="text-xs text-slate-500">Credit account</p>
                    <p className="mt-1 text-sm font-semibold text-slate-800">
                        {creditCard.name} · •••• {creditCard.lastFour}
                    </p>
                </div>
                <div className="rounded-xl bg-slate-50 p-4">
                    <p className="text-xs text-slate-500">Total credit limit</p>
                    <p className="mt-1 text-sm font-semibold text-slate-800">
                        {formatCurrency(creditCard.creditLimit)}
                    </p>
                </div>
                <div className="rounded-xl bg-slate-50 p-4">
                    <p className="text-xs text-slate-500">Allocated to applications</p>
                    <p className="mt-1 text-sm font-semibold text-slate-800">
                        {formatCurrency(pendingLimit)}
                    </p>
                </div>
                <div className="rounded-xl bg-violet-50 p-4">
                    <p className="text-xs text-violet-700">Available to allocate</p>
                    <p className="mt-1 text-sm font-semibold text-violet-800">
                        {formatCurrency(availableToAllocate)}
                    </p>
                </div>
            </div>

            {isFormOpen && (
                <form
                    onSubmit={handleSubmit}
                    className="mt-5 rounded-xl border border-violet-100 bg-violet-50/40 p-4 sm:p-5"
                >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                            <h3 className="text-sm font-semibold text-slate-900">
                                {editingApplicationId
                                    ? 'Adjust application'
                                    : 'Supplementary card application'}
                            </h3>
                            <p className="mt-1 text-xs leading-5 text-slate-500">
                                This monthly spending cap is reserved from the primary credit limit
                                while the application is pending. It resets each billing cycle.
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={closeForm}
                            aria-label="Close application form"
                            className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 hover:bg-white"
                        >
                            <span aria-hidden="true" className="text-xl leading-none">
                                ×
                            </span>
                        </button>
                    </div>

                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                        <div>
                            <label
                                htmlFor="supplementary-cardholder"
                                className="mb-1.5 block text-xs font-medium text-slate-700"
                            >
                                Supplementary cardholder
                            </label>
                            <input
                                id="supplementary-cardholder"
                                required
                                maxLength={80}
                                value={cardholder}
                                onChange={(event) => setCardholder(event.target.value)}
                                placeholder="Enter full name"
                                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
                            />
                        </div>
                        <div>
                            <label
                                htmlFor="supplementary-relationship"
                                className="mb-1.5 block text-xs font-medium text-slate-700"
                            >
                                Relationship
                            </label>
                            <select
                                id="supplementary-relationship"
                                required
                                value={relationship}
                                onChange={(event) => setRelationship(event.target.value)}
                                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
                            >
                                <option value="" disabled>
                                    Choose relationship
                                </option>
                                <option value="Spouse">Spouse</option>
                                <option value="Child">Child</option>
                                <option value="Parent">Parent</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                    </div>

                    <div className="mt-5">
                        <div className="flex flex-wrap items-end justify-between gap-3">
                            <label
                                htmlFor="supplementary-credit-limit"
                                className="text-xs font-medium text-slate-700"
                            >
                                Requested monthly spending limit
                            </label>
                            <div className="flex h-10 items-center rounded-lg border border-slate-200 bg-white px-3">
                                <span className="mr-1 text-sm text-slate-400">$</span>
                                <input
                                    id="supplementary-credit-limit"
                                    type="number"
                                    inputMode="numeric"
                                    required
                                    min={minimumLimit}
                                    max={formMaximum}
                                    step={limitStep}
                                    value={requestedLimit}
                                    onChange={(event) => setRequestedLimit(event.target.value)}
                                    className="w-24 bg-transparent text-right text-sm font-semibold text-slate-900 outline-none"
                                />
                            </div>
                        </div>
                        <input
                            aria-label="Adjust requested spending limit"
                            type="range"
                            min={minimumLimit}
                            max={formMaximum}
                            step={limitStep}
                            value={Math.min(Number(requestedLimit) || minimumLimit, formMaximum)}
                            onChange={(event) => setRequestedLimit(event.target.value)}
                            className="mt-3 w-full accent-violet-600"
                        />
                        <div className="flex justify-between text-[11px] text-slate-400">
                            <span>{formatCurrency(minimumLimit)}</span>
                            <span>Up to {formatCurrency(formMaximum)}</span>
                        </div>
                    </div>

                    <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                        <button
                            type="button"
                            onClick={closeForm}
                            className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="inline-flex h-10 items-center justify-center rounded-lg bg-violet-600 px-4 text-sm font-semibold text-white hover:bg-violet-700"
                        >
                            {editingApplicationId ? 'Save changes' : 'Submit application'}
                        </button>
                    </div>
                </form>
            )}

            <div className="mt-5">
                <h3 className="text-sm font-semibold text-slate-800">Applications</h3>
                {applications.length === 0 ? (
                    <p className="mt-2 rounded-xl border border-dashed border-slate-200 px-4 py-5 text-sm text-slate-500">
                        No supplementary card applications yet.
                    </p>
                ) : (
                    <div className="mt-3 space-y-3">
                        {applications.map((application) => (
                            <article
                                key={application.id}
                                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 px-4 py-3"
                            >
                                <div className="flex min-w-0 items-center gap-3">
                                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-violet-50 text-violet-700">
                                        <Icon name="profile" className="h-[18px] w-[18px]" />
                                    </span>
                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-semibold text-slate-800">
                                            {application.cardholder}
                                        </p>
                                        <p className="mt-1 text-xs text-slate-500">
                                            {application.relationship} · {application.status}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex flex-wrap items-center gap-3">
                                    <div className="text-right">
                                        <p className="text-[11px] text-slate-500">Monthly cap</p>
                                        <p className="text-sm font-semibold text-slate-800">
                                            {formatCurrency(application.requestedLimit)}
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => openEditApplication(application)}
                                        className="text-xs font-semibold text-violet-700 hover:text-violet-800"
                                    >
                                        Adjust limit
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => cancelApplication(application)}
                                        className="text-xs font-semibold text-rose-600 hover:text-rose-700"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>

            <p aria-live="polite" className="mt-4 min-h-5 text-sm font-medium text-violet-700">
                {statusMessage}
            </p>
            <p className="mt-2 text-xs leading-5 text-slate-400">
                Demo only. Applications and limit allocations are local to this screen and do not
                change a real credit account. Monthly caps are allocated from the primary card’s
                full credit limit, not its current available balance. They renew each billing cycle
                and do not change the account’s overall credit line. Limits are set in{' '}
                {`$${limitStep}`} increments.
            </p>
        </section>
    );
}
