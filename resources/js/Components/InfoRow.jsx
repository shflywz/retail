export default function InfoRow({ label, value }) {
    return (
        <div className="flex items-center justify-between py-3 border-b border-gray-200 last:border-b-0">
            <span className="text-sm text-gray-500">{label}</span>
            <span className="text-sm font-medium text-gray-900 truncate">{value}</span>
        </div>
    );
}
