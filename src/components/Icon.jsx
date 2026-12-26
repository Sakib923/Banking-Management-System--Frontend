export default function Icon({ name, className = 'h-5 w-5' }) {
    const common = {
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.8,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
    };

    const drawings = {
        overview: (
            <>
                <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
                <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
                <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
                <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
            </>
        ),
        transfer: (
            <>
                <path d="M4 8h14" />
                <path d="m14 4 4 4-4 4M20 16H6" />
                <path d="m10 12-4 4 4 4" />
            </>
        ),
        transactions: (
            <>
                <path d="M8 6h13M8 12h13M8 18h13" />
                <path d="M3 6h.01M3 12h.01M3 18h.01" />
            </>
        ),
        cards: (
            <>
                <rect x="3" y="5" width="18" height="14" rx="2.5" />
                <path d="M3 10h18M7 15h3" />
            </>
        ),
        payments: (
            <>
                <rect x="3" y="4.5" width="18" height="16" rx="2" />
                <path d="M7 2.5v4M17 2.5v4M3 9.5h18M8 13.5h2M14 13.5h2M8 17h2" />
            </>
        ),
        profile: (
            <>
                <circle cx="12" cy="8" r="3.5" />
                <path d="M5 20c.7-3.1 3.4-5 7-5s6.3 1.9 7 5" />
            </>
        ),
        bank: (
            <>
                <path d="m3 9 9-5 9 5H3zM5 10v8m4-8v8m6-8v8m4-8v8M3 21h18M3 18h18" />
            </>
        ),
        arrowUp: (
            <>
                <path d="M12 19V5m-6 6 6-6 6 6" />
            </>
        ),
        arrowDown: (
            <>
                <path d="M12 5v14m6-6-6 6-6-6" />
            </>
        ),
        plus: (
            <>
                <path d="M12 5v14M5 12h14" />
            </>
        ),
        arrowRight: (
            <>
                <path d="M5 12h14m-6-6 6 6-6 6" />
            </>
        ),
        search: (
            <>
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 4.5 4.5" />
            </>
        ),
        bell: (
            <>
                <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
                <path d="M10 21h4" />
            </>
        ),
        basket: (
            <>
                <path d="m5 9 1.2 11h11.6L19 9H5zM9 9l3-5 3 5M9 13v3m6-3v3" />
            </>
        ),
        income: (
            <>
                <path d="M12 19V5m-6 6 6-6 6 6" />
                <path d="M5 20h14" />
            </>
        ),
        transport: (
            <>
                <path d="M5 16h14l-1-8H6l-1 8zM7 8l1-3h8l1 3M5 13h14M8 19h.01M16 19h.01" />
            </>
        ),
        music: (
            <>
                <path d="M9 18V5l12-2v13" />
                <circle cx="6" cy="18" r="3" />
                <circle cx="18" cy="16" r="3" />
            </>
        ),
        shield: (
            <>
                <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z" />
                <path d="m9 12 2 2 4-4" />
            </>
        ),
    };

    return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className={className} {...common}>
            {drawings[name] || drawings.overview}
        </svg>
    );
}