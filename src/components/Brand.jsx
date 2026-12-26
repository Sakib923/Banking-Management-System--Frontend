import { Link } from 'react-router';
import Icon from './Icon';

export default function Brand() {
    return (
        <Link
            to="/"
            className="flex items-center gap-3 text-lg font-semibold tracking-tight text-white"
        >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-600 shadow-[0_8px_24px_rgba(124,58,237,0.3)]">
                <Icon name="bank" className="h-5 w-5" />
            </span>
            <span>
                Banking<span className="text-violet-300">.</span>
            </span>
        </Link>
    );
}
