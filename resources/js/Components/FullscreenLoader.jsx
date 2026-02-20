export default function FullscreenLoader({ text = "Loading...", show = true }) {
  return (
    <div
      className={`
        fixed inset-0 z-[9999] flex items-center justify-center
        transition-opacity duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]
        ${show ? "opacity-100 backdrop-blur-sm bg-white/40" : "opacity-0 pointer-events-none"}
      `}
    >
      <div
        className={`
          flex flex-col items-center gap-5
          transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]
          ${show ? "scale-100 translate-y-0" : "scale-95 translate-y-2"}
        `}
      >
        {/* dot loader */}
        <div className="flex gap-2">
          <span
            className="w-2.5 h-2.5 bg-gray-900 rounded-full animate-[dotPulse_1.4s_ease-in-out_infinite]"
            style={{ animationDelay: "-0.32s" }}
          />
          <span
            className="w-2.5 h-2.5 bg-gray-900 rounded-full animate-[dotPulse_1.4s_ease-in-out_infinite]"
            style={{ animationDelay: "-0.16s" }}
          />
          <span className="w-2.5 h-2.5 bg-gray-900 rounded-full animate-[dotPulse_1.4s_ease-in-out_infinite]" />
        </div>

        {/* text */}
        {text && (
          <p className="text-sm text-gray-700 tracking-wide select-none">
            {text}
          </p>
        )}
      </div>

      {/* animation keyframes */}
      <style>
        {`
          @keyframes dotPulse {
            0%, 80%, 100% { transform: scale(0.6); opacity: .4; }
            40% { transform: scale(1); opacity: 1; }
          }
        `}
      </style>
    </div>
  );
}