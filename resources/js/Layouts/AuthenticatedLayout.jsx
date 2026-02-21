import ApplicationLogo from '@/Components/ApplicationLogo';
import { useState, useRef, useEffect } from 'react';
import { usePage, router, Head } from '@inertiajs/react';
import SidebarMenu from '../Components/SidebarMenu';
import Icon from "@mdi/react";
import * as mdiIcons from "@mdi/js";

// Wrapper untuk hilangkan warning `jsx`
function SafeIcon(props) {
    const { jsx, ...rest } = props;
    return <Icon {...rest} />;
}

export default function AuthenticatedLayout({ header, children, defaultContent }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [userMenuOpen, setUserMenuOpen] = useState(false);
    const [search, setSearch] = useState('');
    const [iframeSrc, setIframeSrc] = useState(defaultContent || null);

    const dropdownRef = useRef(null);
    const { auth } = usePage().props;
    const user = auth.user;

    const getInitials = (name = '') => name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase();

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

    const loadIframe = (route) => setIframeSrc(route);

    useEffect(() => {
        window.history.replaceState(null, '', '/main');

        const onPopState = () => window.history.pushState(null, '', '/main');

        window.addEventListener('popstate', onPopState);
        return () => window.removeEventListener('popstate', onPopState);
    }, []);

    return (
        <>
            <Head title="RetailApp" />
            <div className="min-h-screen bg-gray-50 text-gray-900 flex">
                <SidebarMenu
                    isOpen={sidebarOpen}
                    onClose={() => setSidebarOpen(false)}
                    onNavigate={loadIframe}
                />

                {/* Main Area */}
                <div className="flex-1 flex flex-col">
                    {/* Navbar */}
                    <nav className="bg-brand backdrop-blur-sm shadow-sm border-b border-gray-200 sticky top-0 z-30">
                        <div className="px-4 sm:px-6 lg:px-8">
                            <div className="flex h-16 items-center justify-between gap-4">
                                <div className="flex items-center gap-3 shrink-0">
                                    <button
                                        onClick={() => setSidebarOpen(true)}
                                        className="p-2 rounded-md hover:bg-brand-soft focus:bg-brand-soft focus:outline-none"
                                    >
                                        <SafeIcon className="text-app-bg" path={mdiIcons.mdiMenu} size={1} />
                                    </button>
                                    <ApplicationLogo className="h-6 w-auto text-blue-600" />
                                </div>

                                {/* Search */}
                                <div className="hidden md:flex flex-1 max-w-xl mx-6 justify-center">
                                    <form onSubmit={handleSearch} className="group relative flex items-center">
                                        <div className="flex items-center h-10 bg-app-bg border border-gray-200 rounded-full overflow-hidden transition-all duration-300 ease-out w-10 group-hover:w-72 focus-within:w-72">
                                            <button
                                                type="submit"
                                                className="relative w-10 h-10 rounded-full text-app-alt hover:text-gray-700 focus:outline-none flex-shrink-0"
                                            >
                                                <SafeIcon
                                                    path={mdiIcons.mdiMagnify}
                                                    size={0.9}
                                                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                                                />
                                            </button>
                                            <input
                                                type="text"
                                                value={search}
                                                onChange={(e) => setSearch(e.target.value)}
                                                placeholder="Cari data..."
                                                className="w-full bg-transparent px-2 text-sm opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus:opacity-100 border-0 focus:border-0 outline-none focus:outline-none ring-0 focus:ring-0 hover:outline-none hover:ring-0"
                                            />
                                        </div>
                                    </form>
                                </div>

                                {/* User Dropdown */}
                                {user && (
                                    <div ref={dropdownRef} className="relative hidden sm:flex items-center">
                                        <button
                                            onClick={() => setUserMenuOpen((v) => !v)}
                                            className="group flex items-center gap-3 px-1 py-1 rounded-full bg-app-bg transition focus:outline-none"
                                        >
                                            <div className="relative w-7 h-7">
                                                <div className="w-full h-full rounded-full bg-brand text-white flex items-center justify-center font-semibold overflow-hidden">
                                                    {user.biodata.avatar_url ? <img src={user.biodata.avatar_url} alt={user.name} className="w-full h-full object-cover" /> : getInitials(user.email)}
                                                </div>
                                            </div>
                                            <SafeIcon
                                                path={mdiIcons.mdiChevronDown}
                                                size={0.75}
                                                className={`text-app-muted transition-transform duration-300 ${userMenuOpen ? 'rotate-180' : ''}`}
                                            />
                                        </button>

                                        {/* Dropdown */}
                                        <div
                                            className={`absolute right-0 top-full mt-3 w-90 rounded-2xl bg-white shadow-xl border border-gray-100 z-40 overflow-hidden transition-all duration-300 origin-top-right ${
                                                userMenuOpen
                                                    ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
                                                    : 'opacity-0 -translate-y-3 scale-95 pointer-events-none'
                                            }`}
                                        >
                                            {/* Header */}
                                            <div className="px-5 py-4 bg-white">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 rounded-full bg-brand text-white flex items-center justify-center font-semibold">
                                                        {user.biodata.avatar_url ? <img src={user.biodata.avatar_url} alt={user.name} className="w-full h-full object-cover rounded-full" /> : getInitials(user.email)}
                                                    </div>
                                                    <div className="min-w-0">
                                                        <p className="text-sm font-semibold text-font-header truncate">{auth.user.biodata.full_name_complete}</p>
                                                        <p className="text-xs text-gray-500 text-font-body truncate">{user.email}</p>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Menu */}
                                            <div className="py-2">
                                                <button
                                                    onClick={() => {
                                                        loadIframe('/profile');
                                                        setUserMenuOpen(false);
                                                    }}
                                                    className="flex items-center gap-3 px-5 py-2.5 text-sm hover:bg-gray-100 transition w-full text-left"
                                                >
                                                    <SafeIcon className="text-brand" path={mdiIcons.mdiAccountEdit} size={1} />
                                                    <span className="font-semibold text-brand">Pengaturan</span>
                                                </button>
                                            </div>

                                            {/* Logout */}
                                            <div className="border-t">
                                                <button
                                                    onClick={() => router.post('/logout')}
                                                    className="w-full flex items-center gap-3 px-5 py-3 text-sm text-red-600 hover:bg-red-50 transition"
                                                >
                                                    <SafeIcon className="text-brand" path={mdiIcons.mdiLogout} size={1} />
                                                    <span className="font-semibold text-red">Logout</span>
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
                        {iframeSrc ? (
                            <iframe
                                src={iframeSrc}
                                sandbox="allow-scripts allow-same-origin"
                                className="w-full h-full flex-1 border-0"
                                title="content-frame"
                            />
                        ) : (
                            children
                        )}
                    </main>
                </div>
            </div>
        </>
    );
}