import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function NotFoundPage({missingPath }) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-screen bg-[#f3f2ef] px-4 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className="text-[8rem] font-bold text-gray-300 animate-bounce">404</h1>
      <h2 className="text-3xl font-semibold mt-4 text-gray-700">
        Oops! Halaman tidak ditemukan.
      </h2>
      <p className="mt-2 text-gray-500 max-w-sm">
        URL: <span className="font-mono text-gray-700">{missingPath}</span> tidak ada.
      </p>

      {/* Tambahan dekoratif */}
      <motion.div
        className="absolute bottom-10 opacity-20 text-[6rem] font-bold text-gray-200"
        animate={{ y: [-10, 10, -10] }}
        transition={{ repeat: Infinity, duration: 4 }}
      >
        🔍
      </motion.div>
    </motion.div>
  )
}
