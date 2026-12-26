import { Link } from 'react-router';

function AuthLayout({ children }) {
    return (
        <main className="min-h-screen w-full bg-white text-slate-950">
            <div className="flex min-h-screen w-full overflow-hidden bg-white">{children}</div>
        </main>
    );
}

function Sidebar({ children }) {
    return (
        <section className="relative hidden min-h-full w-[44%] flex-col justify-between overflow-hidden bg-[#17151f] p-10 text-white lg:flex xl:p-14">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_18%,rgba(139,92,246,0.22),transparent_23%),radial-gradient(circle_at_20%_85%,rgba(76,29,149,0.18),transparent_28%)]" />
            {children}
        </section>
    );
}

function SidebarBrand({ children, to = '/' }) {
    return (
        <Link
            to={to}
            className="relative z-10 flex items-center gap-3 text-lg font-semibold tracking-tight"
        >
            {children}
        </Link>
    );
}

function MobileBrand({ children, to = '/' }) {
    return (
        <Link to={to} className="mb-10 flex items-center gap-2.5 text-base font-semibold lg:hidden">
            {children}
        </Link>
    );
}

function Content({ children }) {
    return (
        <section className="flex min-h-screen w-full items-center justify-center px-5 py-10 sm:px-10 md:min-h-0 lg:w-[56%]">
            <div className="w-full max-w-110">{children}</div>
        </section>
    );
}

function Heading({ eyebrow, title, children }) {
    return (
        <div className="mb-8">
            <p className="mb-2 text-sm font-medium text-violet-600">{eyebrow}</p>
            <h2 className="text-[34px] font-semibold tracking-[-0.035em] text-slate-950 sm:text-[40px]">
                {title}
            </h2>
            {children}
        </div>
    );
}

AuthLayout.Sidebar = Sidebar;
AuthLayout.SidebarBrand = SidebarBrand;
AuthLayout.MobileBrand = MobileBrand;
AuthLayout.Content = Content;
AuthLayout.Heading = Heading;

export default AuthLayout;
