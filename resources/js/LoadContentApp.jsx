import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { lazy, Suspense, useEffect, useState } from 'react'
import Profile from './Pages/Profile'
import RouteLoadingBar from './Components/RouteLoadingBar'
import NotFoundPage from './Pages/NotFoundPage'

// Import semua screens
const modules = import.meta.glob('./Modules/**/Index.jsx')

// Top progress bar component
const TopProgressBar = ({ isActive }) => {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!isActive) {
      setProgress(100)
      const timeout = setTimeout(() => setProgress(0), 300)
      return () => clearTimeout(timeout)
    }

    let interval = setInterval(() => {
      setProgress(prev => Math.min(prev + Math.random() * 10, 90))
    }, 200)

    return () => clearInterval(interval)
  }, [isActive])

  return (
    <AnimatePresence>
      {progress > 0 && (
        <motion.div
          className="fixed top-0 left-0 h-1 bg-blue-600 z-50"
          style={{ width: `${progress}%` }}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          exit={{ width: '100%', opacity: 0 }}
          transition={{ ease: 'easeOut', duration: 0.3 }}
        />
      )}
    </AnimatePresence>
  )
}

// Full-screen loading spinner with text
const LoadingScreen = () => (
  <motion.div
    className="fixed inset-0 flex flex-col items-center justify-center bg-[#f3f2ef] z-50"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
  >
    <div className="w-20 h-20 border-4 border-gray-300 border-t-[#4f46e5] rounded-full animate-spin mb-4"></div>
    <motion.p
      className="text-gray-600 font-semibold"
      animate={{ y: [0, -5, 0], opacity: [0.7, 1, 0.7] }}
      transition={{ repeat: Infinity, duration: 1.2 }}
    >
      Loading module...
    </motion.p>
  </motion.div>
)

export default function LoadContentApp({ initialPath, data }) {
  const location = useLocation()
  const [loading, setLoading] = useState(false)

  // Normalisasi path
  const normalizedPathname = location.pathname.replace(/_/g, '')
  const bootstrapUrl = '/' + initialPath
    .replace('Modules/', '')
    .split('/')
    .map(p => p.toLowerCase())
    .join('/')

  // Lazy module
  const fileName = initialPath.split('/').pop() + '.jsx'
  const key = Object.keys(modules).find(k => k.endsWith(fileName))
  const LazyScreen = key ? lazy(modules[key]) : null
  const isModuleNotFound = !key && location.pathname !== '/' && location.pathname !== '/profile'

  return (
    <div className="relative min-h-screen bg-[#f3f2ef] overflow-hidden">
      {/* Top route loading bar (static) */}
      <RouteLoadingBar />

      {/* Top progress bar dinamis */}
      <TopProgressBar isActive={loading} />

      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="min-h-screen"
      >
        <Suspense fallback={<LoadingScreen />}>
          <Routes
            location={location}
          >
            {/* Default bootstrap route */}
            <Route path="/" element={<Navigate to={bootstrapUrl} replace />} />

            {/* Profile statis */}
            <Route path="/profile" element={<Profile user={data} />} />

            {/* Redirect dari underscore URL ke normalized URL */}
            {location.pathname.includes('_') && (
              <Route
                path={location.pathname}
                element={<Navigate to={normalizedPathname} replace />}
              />
            )}

            {/* Module screens */}
            {LazyScreen && (
              <Route
                path={bootstrapUrl}
                element={
                  <ModuleWrapper setLoading={setLoading}>
                    <LazyScreen />
                  </ModuleWrapper>
                }
              />
            )}

            {/* Fallback 404 */}
            <Route 
              path="*" 
              element={<NotFoundPage missingPath={location.pathname} />} 
            />
          </Routes>
        </Suspense>
      </motion.div>
    </div>
  )
}

// Wrapper untuk mendeteksi loading module
function ModuleWrapper({ children, setLoading }) {
  useEffect(() => {
    setLoading(true)
    const timer = setTimeout(() => setLoading(false), 300) // delay minimal agar progress terlihat
    return () => clearTimeout(timer)
  }, [setLoading])

  return children
}
