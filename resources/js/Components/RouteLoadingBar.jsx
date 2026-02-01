// RouteLoadingBar.jsx
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

export default function RouteLoadingBar() {
    const location = useLocation()
    const [progress, setProgress] = useState(0)

    useEffect(() => {
        let start = Date.now()
        setProgress(20) // mulai sedikit

        const update = () => {
            const elapsed = Date.now() - start
            if (elapsed < 200) {
                setProgress(20 + (elapsed / 200) * 50) // 20% → 70%
                requestAnimationFrame(update)
            } else {
                setProgress(100) // selesai
                setTimeout(() => setProgress(0), 100) // hide bar
            }
        }
        requestAnimationFrame(update)
    }, [location.pathname])

    if (progress === 0) return null

    return (
        <div className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent">
            <div
                className="h-full bg-[#1877F2] transition-all duration-150 ease-out"
                style={{ width: `${progress}%` }}
            />
        </div>
    )
}
