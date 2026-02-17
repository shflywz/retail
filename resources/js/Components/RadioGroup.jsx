export default function RadioGroup({ label, options = [], value, onChange, name, className = "" }) {
  return (
    <div className={`w-full ${className}`}>
      {label && <label className="form-label mb-2 block font-medium text-gray-700">{label}</label>}

      <div className="flex gap-4">
        {options.map((option) => {
          const isSelected = value === option.value;
          return (
            <label
              key={option.value}
              className="flex items-center gap-2 cursor-pointer select-none"
            >
              <span
                className={`w-5 h-5 flex items-center justify-center rounded-full border-2 transition
                  ${isSelected ? "border-brand bg-brand" : "border-gray-300 bg-white"}
                `}
              >
                {isSelected && <span className="w-2.5 h-2.5 rounded-full bg-white" />}
              </span>
              <span className="text-gray-700">{option.label}</span>
              <input
                type="radio"
                name={name}
                value={option.value}
                className="hidden"
                checked={isSelected}
                onChange={() => onChange(option.value)}
              />
            </label>
          );
        })}
      </div>
    </div>
  );
}
