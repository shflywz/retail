import React, { useState, useRef, useEffect, useCallback } from "react";
import ReactDOM from "react-dom";
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  isSameMonth,
  isSameDay,
} from "date-fns";
import id from "date-fns/locale/id";

export default function DatePicker({
  mode = "single",
  value = null,
  onChange = () => {},
  label = "",
  placeholder = "Pilih tanggal",
  className = "",
  maxDate = null,
  minDate = null,
  showTime = false,
}) {
  const [showCalendar, setShowCalendar] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(value);
  const [range, setRange] = useState({ from: null, to: null });
  const [selectedTime, setSelectedTime] = useState({ hours: "00", minutes: "00" });
  const [dropdownStyle, setDropdownStyle] = useState({});

  const inputRef = useRef();
  const calendarRef = useRef();

  // Fungsi menghitung posisi dropdown
  const updateDropdownPosition = useCallback(() => {
    if (inputRef.current) {
      const rect = inputRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const dropdownHeight = 400; // perkiraan tinggi dropdown, bisa disesuaikan
      let top = rect.bottom + 4;
      let left = rect.left;

      // Jika tidak cukup di bawah, taruh di atas
      if (spaceBelow < dropdownHeight && rect.top > dropdownHeight) {
        top = rect.top - dropdownHeight - 4;
      }

      // Batasi agar tidak keluar layar kiri/kanan
      const dropdownWidth = 320; // w-80 = 20rem = 320px
      if (left + dropdownWidth > window.innerWidth) {
        left = window.innerWidth - dropdownWidth - 8;
      }
      if (left < 0) left = 8;

      setDropdownStyle({ top, left });
    }
  }, []);

  // Toggle dropdown
  const toggleCalendar = () => {
    if (!showCalendar) {
      updateDropdownPosition();
    }
    setShowCalendar((prev) => !prev);
  };

  // Klik di luar untuk menutup
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        inputRef.current &&
        !inputRef.current.contains(e.target) &&
        calendarRef.current &&
        !calendarRef.current.contains(e.target)
      ) {
        setShowCalendar(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Update posisi saat scroll/resize jika dropdown terbuka
  useEffect(() => {
    if (!showCalendar) return;

    // Panggil sekali saat pertama kali muncul
    updateDropdownPosition();

    const handleScrollResize = () => {
      updateDropdownPosition();
    };

    window.addEventListener("scroll", handleScrollResize, true);
    window.addEventListener("resize", handleScrollResize);

    return () => {
      window.removeEventListener("scroll", handleScrollResize, true);
      window.removeEventListener("resize", handleScrollResize);
    };
  }, [showCalendar, updateDropdownPosition]);

  // Sync selectedDate dengan value prop
  useEffect(() => {
    setSelectedDate(value);
  }, [value]);

  // Handle date click
  const handleDateClick = (day) => {
    if (mode === "single") {
      setSelectedDate(day);
      if (!showTime) setShowCalendar(false);
      onChange(day);
    } else {
      if (!range.from || (range.from && range.to)) {
        setRange({ from: day, to: null });
        onChange({ from: day, to: null });
      } else if (!range.to) {
        if (day < range.from) {
          setRange({ from: day, to: range.from });
          onChange({ from: day, to: range.from });
        } else {
          setRange({ from: range.from, to: day });
          onChange({ from: range.from, to: day });
          setShowCalendar(false);
        }
      }
    }
  };

  // Time picker
  const handleTimeChange = (e) => {
    const { name, value } = e.target;
    setSelectedTime((prev) => ({ ...prev, [name]: value }));
    if (selectedDate) {
      const updatedDate = new Date(selectedDate);
      updatedDate.setHours(name === "hours" ? Number(value) : Number(selectedTime.hours));
      updatedDate.setMinutes(name === "minutes" ? Number(value) : Number(selectedTime.minutes));
      onChange(updatedDate);
    }
  };

  const renderTimePicker = () => {
    if (!showTime || !selectedDate) return null;
    const hours = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, "0"));
    const minutes = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, "0"));

    return (
      <div className="flex gap-2 px-4 py-3 border-t border-gray-200">
        <select
          name="hours"
          value={selectedTime.hours}
          onChange={handleTimeChange}
          className="w-1/2 border rounded-lg px-2 py-1 focus:outline-none"
        >
          {hours.map((h) => (
            <option key={h} value={h}>{h}</option>
          ))}
        </select>
        <select
          name="minutes"
          value={selectedTime.minutes}
          onChange={handleTimeChange}
          className="w-1/2 border rounded-lg px-2 py-1 focus:outline-none"
        >
          {minutes.map((m) => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
      </div>
    );
  };

  // Header
  const renderHeader = () => {
    const months = Array.from({ length: 12 }, (_, i) =>
      format(new Date(2000, i, 1), "MMMM", { locale: id })
    );

    const currentYear = new Date().getFullYear();
    const startYear = 1900;
    const endYear = currentYear + 10;
    const years = Array.from({ length: endYear - startYear + 1 }, (_, i) => startYear + i);

    return (
      <div className="flex justify-between items-center px-4 py-3 bg-white border-b border-gray-200 rounded-t-2xl">
        <button
          onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
          className="text-gray-500 hover:text-gray-700 transition-colors"
        >
          ◀
        </button>
        <div className="flex gap-2 items-center">
          <select
            value={currentMonth.getMonth()}
            onChange={(e) =>
              setCurrentMonth(new Date(currentMonth.getFullYear(), Number(e.target.value), 1))
            }
            className="text-gray-700 font-semibold bg-transparent border-b-2 border-gray-300 focus:border-blue-400 focus:outline-none transition-colors"
          >
            {months.map((month, idx) => (
              <option key={idx} value={idx}>{month}</option>
            ))}
          </select>
          <select
            value={currentMonth.getFullYear()}
            onChange={(e) =>
              setCurrentMonth(new Date(Number(e.target.value), currentMonth.getMonth(), 1))
            }
            className="text-gray-700 font-semibold bg-transparent border-b-2 border-gray-300 focus:border-blue-400 focus:outline-none transition-colors"
          >
            {years.map((year) => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>
        <button
          onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
          className="text-gray-500 hover:text-gray-700 transition-colors"
        >
          ▶
        </button>
      </div>
    );
  };

  // Render days
  const renderDays = () => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart, { locale: id });
    const endDate = endOfWeek(monthEnd, { locale: id });

    const rows = [];
    let days = [];
    let day = startDate;

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        const cloneDay = day;
        const isDisabled = (minDate && day < minDate) || (maxDate && day > maxDate);

        let isSelected = false;
        let isInRange = false;

        if (mode === "single") {
          isSelected = selectedDate && isSameDay(day, selectedDate);
        } else {
          isSelected = (range.from && isSameDay(day, range.from)) || (range.to && isSameDay(day, range.to));
          if (range.from && range.to && day > range.from && day < range.to) isInRange = true;
        }

        days.push(
          <div
            key={day.toString()}
            onClick={() => !isDisabled && handleDateClick(cloneDay)}
            className={`
              flex items-center justify-center w-10 h-10 rounded-lg text-sm font-medium
              cursor-pointer transition-all
              ${!isSameMonth(day, monthStart) ? "text-gray-300" : "text-gray-700"}
              ${isDisabled ? "text-gray-200 cursor-not-allowed" : ""}
              ${isSelected ? "bg-blue-500 text-white shadow-md" : ""}
              ${isInRange ? "bg-blue-100" : ""}
              hover:bg-blue-200
            `}
          >
            {format(day, "d")}
          </div>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <div key={day.toString()} className="grid grid-cols-7 gap-1 mt-1">
          {days}
        </div>
      );
      days = [];
    }
    return <div className="p-4">{rows}</div>;
  };

  // Display value
  const displayValue = () => {
    if (mode === "single") {
      if (!selectedDate) return "";
      let str = format(selectedDate, "dd-MM-yyyy");
      if (showTime) str += ` ${selectedTime.hours}:${selectedTime.minutes}`;
      return str;
    }
    if (mode === "range") {
      const from = range.from ? format(range.from, "dd-MM-yyyy") : "";
      const to = range.to ? format(range.to, "dd-MM-yyyy") : "";
      return from && to ? `${from} → ${to}` : from;
    }
    return "";
  };

  return (
    <div className={`relative w-full ${className}`} ref={inputRef}>
      {label && <label className="form-label text-font-body">{label}</label>}
      <div
        onClick={toggleCalendar}
        className="w-full cursor-pointer flex justify-between items-center bg-white"
      >
        <input
          type="text"
          value={displayValue() || placeholder}
          readOnly
          className={`form-underline cursor-pointer ${
            displayValue()
              ? "text-gray-900"
              : "text-gray-400 "
          }`}
          placeholder={placeholder}
        />
      </div>

      {showCalendar &&
        ReactDOM.createPortal(
          <div
            ref={calendarRef}
            className="fixed z-[9999] w-80 bg-white rounded-3xl shadow-2xl border border-gray-200"
            style={{
              top: dropdownStyle.top,
              left: dropdownStyle.left,
            }}
          >
            {renderHeader()}
            <div className="grid grid-cols-7 text-xs text-gray-500 px-4 pt-2">
              <div>Min</div><div>Sel</div><div>Rab</div><div>Kam</div><div>Jum</div><div>Sab</div><div>Min</div>
            </div>
            {renderDays()}
            {renderTimePicker()}
          </div>,
          document.body
        )}
    </div>
  );
}