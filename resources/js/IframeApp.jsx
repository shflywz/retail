// IframeApp.jsx
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import Profile from './Pages/Profile'
import RouteLoadingBar from './Components/RouteLoadingBar'

export default function IframeApp({ initialPath }) {
    const location = useLocation()

    return (
        <div className="relative min-h-screen bg-[#f3f2ef] overflow-hidden">
            
            {/* Progress bar */}
            <RouteLoadingBar />

            {/* Konten */}
            <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                    duration: 0.18, // lebih cepat
                    ease: [0.22, 1, 0.36, 1],
                }}
                className="min-h-screen"
            >
                <Routes location={location}>
                    <Route path="/" element={<Navigate to={initialPath} replace />} />
                    <Route path="/profile" element={<Profile />} />
                    {/* route lain */}
                </Routes>
            </motion.div>
        </div>
    )
}
