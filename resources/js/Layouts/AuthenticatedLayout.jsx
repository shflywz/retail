import ApplicationLogo from '@/Components/ApplicationLogo';
import { useState, useRef, useEffect } from 'react';
import { usePage, Link, router } from '@inertiajs/react';
import SidebarMenu from '../Components/SidebarMenu';
import Icon from '@mdi/react';
import {
    mdiMenu,
    mdiChevronDown,
    mdiMagnify
} from '@mdi/js';

export default function AuthenticatedLayout({ header, children }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [userMenuOpen, setUserMenuOpen] = useState(false);
    const [search, setSearch] = useState('');

    const dropdownRef = useRef(null);

    const { auth } = usePage().props;
    const user = auth?.user;

    const getInitials = (name = '') =>
        name
            .split(' ')
            .map(n => n[0])
            .join('')
            .slice(0, 2)
            .toUpperCase();

    // close dropdown when click outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setUserMenuOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (!search.trim()) return;
        router.get('/search', { q: search }, { preserveState: true, replace: true });
    };

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 flex">
            {/* Sidebar */}
            <SidebarMenu
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            {/* Main Area */}
            <div className="flex-1 flex flex-col">
                {/* Navbar */}
                <nav className="bg-blue-200/90 backdrop-blur-sm shadow-sm border-b border-gray-200 sticky top-0 z-30">
                    <div className="px-4 sm:px-6 lg:px-8">
                        <div className="flex h-16 items-center justify-between gap-4">
                            {/* Left */}
                            <div className="flex items-center gap-3 shrink-0">
                                <button
                                    onClick={() => setSidebarOpen(true)}
                                    className="p-2 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <Icon path={mdiMenu} size={1} />
                                </button>

                                <Link href="/">
                                    <ApplicationLogo className="h-9 w-auto text-blue-600" />
                                </Link>
                            </div>

                            {/* Search */}
                            <div className="hidden md:flex flex-1 max-w-xl mx-6 justify-center">
                                <form
                                    onSubmit={handleSearch}
                                    className="group relative flex items-center"
                                >
                                    <div className="
                                        flex items-center
                                        h-10
                                        bg-gray-100
                                        border border-gray-200
                                        rounded-full
                                        overflow-hidden
                                        transition-all duration-300 ease-out
                                        w-10
                                        group-hover:w-72
                                        focus-within:w-72
                                    ">
                                        <button
                                            type="submit"
                                            className="
                                                relative w-10 h-10
                                                rounded-full
                                                text-gray-500 hover:text-gray-700
                                                focus:outline-none
                                                flex-shrink-0
                                            "
                                        >
                                            <Icon
                                                path={mdiMagnify}
                                                size={0.9}
                                                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                                            />
                                        </button>

                                        <input
                                            type="text"
                                            value={search}
                                            onChange={(e) => setSearch(e.target.value)}
                                            placeholder="Cari data..."
                                            className="
                                                w-full bg-transparent px-2 text-sm
                                                outline-none
                                                opacity-0
                                                transition-opacity duration-200
                                                group-hover:opacity-100
                                                focus:opacity-100
                                            "
                                        />
                                    </div>
                                </form>
                            </div>

                            {/* User Dropdown */}
                            {user && (
                                <div ref={dropdownRef} className="relative hidden sm:flex items-center">
                                    {/* Trigger */}
                                    <button
                                        onClick={() => setUserMenuOpen(v => !v)}
                                        className="
                                            group flex items-center gap-3
                                            px-2 py-1.5 rounded-full
                                            bg-gray-200 hover:bg-gray-300
                                            transition focus:outline-none
                                        "
                                    >
                                        <div className="relative w-6 h-6">
                                            <div className="
                                                w-full h-full rounded-full bg-blue-600 text-white
                                                flex items-center justify-center font-semibold overflow-hidden
                                            ">
                                                {user.avatar ? (
                                                    <img
                                                        src={user.avatar}
                                                        alt={user.name}
                                                        className="w-full h-full object-cover"
                                                    />
                                                ) : (
                                                    getInitials(user.name)
                                                )}
                                            </div>
                                        </div>

                                        <div className="hidden md:flex flex-col items-start leading-tight">
                                            <span className="text-sm font-medium text-gray-700">
                                                {user.name}
                                            </span>
                                        </div>

                                        <Icon
                                            path={mdiChevronDown}
                                            size={0.75}
                                            className={`text-gray-400 transition-transform duration-300 ${
                                                userMenuOpen ? 'rotate-180' : ''
                                            }`}
                                        />
                                    </button>

                                    {/* Dropdown */}
                                    <div
                                        className={`
                                            absolute right-0 top-full mt-3 w-64
                                            rounded-2xl bg-white shadow-xl border border-gray-100
                                            z-40 overflow-hidden
                                            transition-all duration-300
                                            origin-top-right
                                            ${userMenuOpen
                                                ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
                                                : 'opacity-0 -translate-y-3 scale-95 pointer-events-none'}
                                        `}
                                    >
                                        {/* Header */}
                                        <div className="px-5 py-4 bg-gray-50">
                                            <div className="flex items-center gap-3">
                                                <div className="
                                                    w-10 h-10 rounded-full bg-blue-600 text-white
                                                    flex items-center justify-center font-semibold
                                                ">
                                                    {user.avatar ? (
                                                        <img
                                                            src={user.avatar}
                                                            alt={user.name}
                                                            className="w-full h-full object-cover rounded-full"
                                                        />
                                                    ) : (
                                                        getInitials(user.name)
                                                    )}
                                                </div>

                                                <div className="min-w-0">
                                                    <p className="text-sm font-semibold text-gray-800 truncate">
                                                        {user.name}
                                                    </p>
                                                    <p className="text-xs text-gray-500 truncate">
                                                        {user.email}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Menu */}
                                        <div className="py-2">
                                            <Link
                                                href="/profile"
                                                className="flex items-center gap-3 px-5 py-2.5 text-sm hover:bg-gray-100 transition"
                                            >
                                                👤 <span>My Profile</span>
                                            </Link>

                                            <Link
                                                href="/settings"
                                                className="flex items-center gap-3 px-5 py-2.5 text-sm hover:bg-gray-100 transition"
                                            >
                                                ⚙️ <span>Settings</span>
                                            </Link>
                                        </div>

                                        {/* Logout */}
                                        <div className="border-t">
                                            <button
                                                onClick={() => router.post('/logout')}
                                                className="
                                                    w-full flex items-center gap-3
                                                    px-5 py-3 text-sm text-red-600
                                                    hover:bg-red-50
                                                    transition
                                                "
                                            >
                                                🚪 <span>Logout</span>
                                            </button>
                                        </div>
                                    </div>

                                </div>
                            )}
                        </div>
                    </div>
                </nav>

                {/* Content */}
                <main className="flex-1 overflow-y-auto flex flex-col">
                    {children}
                </main>
            </div>
        </div>
    );
}
