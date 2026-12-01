import logoUrl from '../assets/images/zaneko_logo_1780609764167.png';
import OfflineNotice from './OfflineNotice';
import { Footer } from './Footer';

export default function DeskLayout({ subtitle = 'Member Loan Portal', actions = null, children }) {
    return (
        <div className="min-h-screen bg-[#020810] text-slate-100">
            <OfflineNotice />
            <header className="border-b border-emerald-500/10 bg-[#020810]">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
                    <a href="#desk" className="flex items-center gap-3" aria-label="Zaneko underwriting desk">
                        <img src={logoUrl} alt="" className="h-9 w-9 rounded-lg object-cover" />
                        <span className="font-bold tracking-wide text-white">ZANEKO</span>
                        <span className="hidden border-l border-slate-700 pl-3 text-sm text-slate-300 sm:inline">
                            {subtitle}
                        </span>
                    </a>
                    <div className="flex flex-wrap items-center gap-3">{actions}</div>
                </div>
            </header>

            <main id="desk" className="mx-auto max-w-7xl space-y-6 px-4 py-7 sm:px-6">
                {children}
            </main>
            <Footer />
        </div>
    );
}
