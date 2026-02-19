// components/DatePicker.jsx
import React, { useState, useRef, useEffect } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { format } from "date-fns";

export default function DatePicker({
  mode = "single", // 'single' atau 'range'
  value = null,
  onChange = () => {},
  label = "",
  placeholder = "Pilih tanggal",
  className = "",
  maxDate = null, // optional
  minDate = null, // optional
}) {
  const [selected, setSelected] = useState(value);
  const [showCalendar, setShowCalendar] = useState(false);
  const ref = useRef(null);

  // close calendar if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setShowCalendar(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (val) => {
    setSelected(val);
    if (mode === "single") {
      onChange(val);
    } else if (mode === "range") {
      onChange(val);
    }
    if (mode === "single") setShowCalendar(false); // auto close single
  };

  const displayValue = () => {
    if (!selected) return "";
    if (mode === "single") return format(selected, "dd-MM-yyyy");
    if (mode === "range") {
      const from = selected.from ? format(selected.from, "dd-MM-yyyy") : "";
      const to = selected.to ? format(selected.to, "dd-MM-yyyy") : "";
      return from || to ? `${from} – ${to}` : "";
    }
    return "";
  };

  return (
    <div className={`form-field relative ${className}`} ref={ref}>
      {label && <label className="form-label text-font-body">{label}</label>}
      <input
        type="text"
        value={displayValue()}
        placeholder={placeholder}
        className="form-underline cursor-pointer"
        readOnly
        onFocus={() => setShowCalendar(true)}
      />
      {showCalendar && (
        <div className="absolute z-10 mt-1 shadow-lg bg-white rounded-lg p-2">
          <DayPicker
            mode={mode}
            selected={selected}
            onSelect={handleSelect}
            disabled={
              maxDate || minDate
                ? { before: minDate || undefined, after: maxDate || undefined }
                : undefined
            }
          />
        </div>
      )}
    </div>
  );
}
