import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link, usePage, router } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { useEffect } from 'react';

export default function GuestLayout({ children }) {
    const { auth } = usePage().props;

    useEffect(() => {
        if (auth?.user) {
            router.replace('/main');
        }
    }, [auth]);

    if (auth?.user) {
        return null;
    }

    const circles = [
        { size: 400, color: 'bg-rose-100', top: '-100px', left: '-100px', duration: 25 },
        { size: 500, color: 'bg-purple-200', bottom: '-150px', right: '-150px', duration: 28 },
        { size: 300, color: 'bg-purple-100', top: '150px', right: '-50px', duration: 22 },
        { size: 350, color: 'bg-rose-200', bottom: '100px', left: '-60px', duration: 30 },
    ];

    return (
        <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#F6F8FC] via-[#F2F5FB] to-[#EEF2FF] flex items-center justify-center px-4">
            <div className="pointer-events-none absolute inset-0">
                {circles.map((circle, idx) => (
                    <motion.div
                        key={idx}
                        animate={{
                            x: [0, 50, -50, 0],
                            y: [0, -30, 30, 0],
                            opacity: [0.4, 0.7, 0.4],
                        }}
                        transition={{
                            duration: circle.duration,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            repeatType: 'mirror',
                        }}
                        className={`absolute rounded-full blur-3xl ${circle.color}`}
                        style={{
                            width: circle.size,
                            height: circle.size,
                            top: circle.top,
                            left: circle.left,
                            bottom: circle.bottom,
                            right: circle.right,
                        }}
                    />
                ))}
            </div>

            <div className="relative w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="hidden md:flex flex-col justify-center gap-6">
                    <Link href="/" className="flex items-center gap-3 mb-6">
                        <ApplicationLogo className="h-10 w-auto text-primary" />
                        <span className="text-3xl font-extrabold text-font-header">Retail App</span>
                    </Link>

                    <h1 className="text-5xl font-extrabold tracking-tight text-font-header leading-snug">
                         Retail Cerdas, <br /> Terasa Sederhana
                    </h1>

                    <p className="mt-2 max-w-lg text-lg text-font-placeholder">
                        Kelola stok, penjualan, dan laporan dengan lebih mudah.
                    </p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.6 }}
                    className="flex justify-center"
                >
                    <div className="relative w-full max-w-md rounded-3xl bg-white/40 backdrop-blur-xl p-8 shadow-xl border border-white/30">
                        <div className="md:hidden flex justify-center mb-6">
                            <ApplicationLogo className="h-16 w-16 text-primary" />
                        </div>

                        {children}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
