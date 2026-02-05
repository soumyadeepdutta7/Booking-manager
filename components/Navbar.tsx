import { CalendarDays } from 'lucide-react';
import Link from 'next/link';

export default function Navbar() {
    return (
        <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center gap-2">
                        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                            <div className="bg-blue-600 p-2 rounded-lg text-white">
                                <CalendarDays size={20} />
                            </div>
                            <span className="font-bold text-xl tracking-tight text-gray-900">
                                BookingMgr
                            </span>
                        </Link>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-2">
                            <Link href="/">
                                <button
                                    className="text-sm font-semibold text-gray-600 hover:text-blue-600 cursor-pointer transition-colors px-4 py-2 rounded-full hover:bg-blue-50"
                                >
                                    Dashboard
                                </button>
                            </Link>
                            <Link href="/history">
                                <button
                                    className="text-sm font-semibold text-gray-600 hover:text-blue-600 cursor-pointer transition-colors px-4 py-2 rounded-full hover:bg-blue-50"
                                >
                                    Travel History
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}
