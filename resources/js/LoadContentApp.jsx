import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { lazy, Suspense } from 'react'
import Profile from './Pages/Profile'
import RouteLoadingBar from './Components/RouteLoadingBar'
import NotFoundPage from './Pages/NotFoundPage'

// Import semua screens
const modules = import.meta.glob('./Modules/**/Index.jsx')

export default function LoadContentApp({ initialPath, data }) {
  const location = useLocation()

  const normalizedPathname = location.pathname.replace(/_/g, '')
  const bootstrapUrl = '/' + initialPath
    .replace('Modules/', '')
    .split('/')
    .map(p => p.toLowerCase())
    .join('/')

  const fileName = initialPath.split('/').pop() + '.jsx'
  const key = Object.keys(modules).find(k => k.endsWith(fileName))
  const LazyScreen = key ? lazy(modules[key]) : null
  const isModuleNotFound = !key && location.pathname !== '/' && location.pathname !== '/profile'

  return (
    <div className="relative min-h-screen bg-[#f3f2ef] overflow-hidden">
      <RouteLoadingBar />

      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="min-h-screen"
      >
        <Suspense fallback={<div>Loading...</div>}>
          <Routes location={location}>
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
            {LazyScreen && <Route path={bootstrapUrl} element={<LazyScreen />} />}

            {/* Fallback */}
            {/* <Route path="*" element={<div>Page not found</div>} /> */}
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
