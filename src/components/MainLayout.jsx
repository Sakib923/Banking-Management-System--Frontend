import { Outlet } from 'react-router';
import BankingSidebar from './BankingSidebar';

export default function MainLayout() {
    return (
        <div className="min-h-screen bg-[#f7f8fc] text-slate-900 lg:flex">
            <BankingSidebar />
            <div className="min-w-0 flex-1">
                <Outlet />
            </div>
        </div>
    );
}
