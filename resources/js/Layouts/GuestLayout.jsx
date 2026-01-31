import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';

export default function GuestLayout({ children }) {
    // multiple circles for background animation
    const circles = [
        { size: 400, color: 'bg-blue-400/25', top: '-100px', left: '-100px', duration: 25 },
        { size: 500, color: 'bg-indigo-400/25', bottom: '-150px', right: '-150px', duration: 28 },
        { size: 300, color: 'bg-purple-400/30', top: '150px', right: '-50px', duration: 22 },
        { size: 350, color: 'bg-pink-400/30', bottom: '100px', left: '-60px', duration: 30 },
    ];

    return (
        <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#F6F8FC] via-[#F2F5FB] to-[#EEF2FF] flex items-center justify-center px-4">
            
            {/* ===== DYNAMIC CIRCLES BACKGROUND ===== */}
            <div className="pointer-events-none absolute inset-0">
                {circles.map((circle, idx) => (
                    <motion.div
                        key={idx}
                        animate={{
                            x: [0, 50, -50, 0],
                            y: [0, -30, 30, 0],
                            opacity: [0.4, 0.7, 0.4]
                        }}
                        transition={{
                            duration: circle.duration,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            repeatType: 'mirror'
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

            {/* ===== MAIN CONTENT ===== */}
            <div className="relative w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                
                {/* LEFT BRANDING */}
                <div className="hidden md:flex flex-col justify-center gap-6">
                    <Link href="/" className="flex items-center gap-3 mb-6">
                        <ApplicationLogo className="h-16 w-16 text-primary" />
                        <span className="text-3xl font-extrabold text-primary">Retail App</span>
                    </Link>

                    <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 leading-snug">
                        Smarter retail, <br />
                        beautifully simple
                    </h1>

                    <p className="mt-2 max-w-lg text-lg text-gray-600">
                        Manage inventory, sales, and analytics with clarity. Experience seamless, modern design inspired by iOS and Facebook.
                    </p>
                </div>

                {/* AUTH CARD – GLASSMORPHISM */}
                <motion.div 
                    initial={{ opacity: 0, y: 20, scale: 0.95 }} 
                    animate={{ opacity: 1, y: 0, scale: 1 }} 
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} 
                    className="flex justify-center"
                >
                    <div className="relative w-full max-w-md rounded-3xl bg-white/40 backdrop-blur-xl p-8 shadow-xl border border-white/30">
                        
                        {/* MOBILE LOGO */}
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
