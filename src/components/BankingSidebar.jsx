import { Link, useLocation } from 'react-router';
import Brand from './Brand';
import Icon from './Icon';

const navigation = [
    {
        label: 'BANKING',
        items: [
            { label: 'Overview', to: '/', icon: 'overview' },
            { label: 'Transfer money', to: '/transfer', icon: 'transfer' },
            { label: 'Transactions', to: '/transactions', icon: 'transactions' },
            { label: 'Cards', to: '/cards', icon: 'cards' },
            { label: 'Payments & bills', to: '/payments', icon: 'payments' },
        ],
    },
    {
        label: 'ACCOUNT',
        items: [{ label: 'My profile', to: '/profile', icon: 'profile' }],
    },
];

export function NavigationLinks({ onNavigate }) {
    const { pathname } = useLocation();

    return (
        <nav aria-label="Banking services" className="space-y-7">
            {navigation.map((group) => (
                <div key={group.label}>
                    <p className="mb-2 px-3 text-[10px] font-semibold tracking-[0.18em] text-slate-500">
                        {group.label}
                    </p>
                    <div className="space-y-1">
                        {group.items.map((item) => {
                            const isActive =
                                (item.label === 'Overview' && pathname === '/') ||
                                (item.label === 'Transfer money' && pathname === '/transfer') ||
                                (item.label === 'Transactions' && pathname === '/transactions') ||
                                (item.label === 'Cards' && pathname === '/cards') ||
                                (item.label === 'Payments & bills' && pathname === '/payments') ||
                                (item.label === 'My profile' && pathname === '/profile');

                            return (
                                <Link
                                    key={item.label}
                                    to={item.to}
                                    onClick={onNavigate}
                                    aria-current={isActive ? 'page' : undefined}
                                    className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                                        isActive
                                            ? 'bg-violet-600 text-white shadow-[0_8px_20px_rgba(124,58,237,0.2)]'
                                            : 'text-slate-400 hover:bg-white/6 hover:text-white'
                                    }`}
                                >
                                    <Icon name={item.icon} className="h-4.5 w-4.5" />
                                    {item.label}
                                    {item.label === 'Payments & bills' && (
                                        <span className="ml-auto rounded-md bg-amber-400/15 px-1.5 py-0.5 text-[10px] font-semibold text-amber-300">
                                            2
                                        </span>
                                    )}
                                </Link>
                            );
                        })}
                    </div>
                </div>
            ))}
        </nav>
    );
}

export default function BankingSidebar() {
    return (
        <aside className="sticky top-0 hidden h-screen w-62.5 shrink-0 flex-col bg-[#17151f] px-5 py-6 lg:flex">
            <Brand />
            <div className="mt-10 flex-1">
                <NavigationLinks />
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/4 p-4">
                <div className="flex items-center gap-2 text-sm font-medium text-white">
                    <Icon name="shield" className="h-4 w-4 text-emerald-400" />
                    Secure banking
                </div>
                <p className="mt-2 text-xs leading-5 text-slate-400">
                    Your account is protected with secure access.
                </p>
            </div>
            <div className="mt-5 flex items-center gap-3 px-2 py-2">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-violet-200 text-xs font-bold text-violet-800">
                    AM
                </span>
                <span className="min-w-0">
                    <span className="block truncate text-sm font-medium text-white">
                        Alex Morgan
                    </span>
                    <span className="block text-xs text-slate-500">Personal account</span>
                </span>
            </div>
        </aside>
    );
}
