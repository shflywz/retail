export default function PrimaryButton({ className = '', disabled, children, ...props }) {
    return (
        <button
            {...props}
            disabled={disabled}
            className={`inline-flex w-full items-center justify-center rounded-2xl bg-brand-soft py-3 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(24,119,242,0.35)] transition-all duration-150 ease-out hover:-translate-y-[1px] hover:shadow-[0_14px_32px_rgba(24,119,242,0.45)] active:translate-y-0 active:scale-[0.985] disabled:opacity-60 disabled:cursor-not-allowed ${className}`}>
            {children}
        </button>
    );
}
