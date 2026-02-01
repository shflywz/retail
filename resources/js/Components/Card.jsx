export default function InfoRow({ title, children }) {
    return (
        <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-md p-6 space-y-4">
            {title && <h2 className="text-sm font-semibold text-gray-800 uppercase tracking-wide">{title}</h2>}
            {children}
        </div>
    );
}
