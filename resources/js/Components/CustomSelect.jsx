import React, { useEffect, useRef, useState } from "react";
import Select from "react-select";

export default function CustomSelect({
  value,
  onChange,
  options = [],
  placeholder = "Select...",
  isClearable = false,
  isMulti = false,
  className = "",
  onInputChange,
  isLoading = false,

  // async props
  async = false,
  loadOptions,
  debounceMs = 400,
  noOptionsMessage
}) {
  const [asyncOptions, setAsyncOptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const controllerRef = useRef(null);
  const debounceRef = useRef(null);
  const loadedDefaultRef = useRef(false); // ← flag load awal

  const customStyles = {
    control: (p, s) => ({
      ...p,
      border: "none",
      borderBottom: s.isFocused
        ? "2px solid var(--iv-action-focus-ring)"
        : "1px solid var(--iv-border-base)",
      borderRadius: 0,
      background: "transparent",
      boxShadow: "none",
      minHeight: 38,
      padding: "0 4px",
      cursor: "pointer",
    }),
    valueContainer: (p) => ({
      ...p,
      padding: isMulti ? "2px 6px" : "0 6px",
      display: "flex",
      flexWrap: isMulti ? "wrap" : "nowrap",
      gap: isMulti ? 4 : 0,
    }),
    singleValue: (p) => ({ ...p, color: "var(--iv-text-body)", margin: 0 }),
    multiValue: (p) => ({
      ...p,
      backgroundColor: "var(--iv-bg-muted)",
      borderRadius: 4,
      padding: "2px 4px",
      margin: "2px 2px 2px 0",
      display: "flex",
      alignItems: "center",
    }),
    placeholder: (p) => ({ ...p, color: "var(--iv-text-placeholder)", margin: 0 }),
    input: (p) => ({ ...p, margin: 0, padding: 0, flex: 1 }),
    menu: (p) => ({ ...p, fontSize: "0.875rem" }),
    dropdownIndicator: (p) => ({ ...p, padding: 4 }),
    indicatorSeparator: () => ({ display: "none" }),
  };

  const runFetch = async (keyword) => {
    if (!async) return;

    if (controllerRef.current) controllerRef.current.abort();

    controllerRef.current = new AbortController();
    setLoading(true);

    try {
      const result = await loadOptions(keyword ?? "", controllerRef.current.signal);
      setAsyncOptions(result || []);
    } catch (err) {
      if (err.name !== "AbortError") console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleInput = (val, meta) => {
    if (onInputChange) onInputChange(val, meta);
    if (!async) return;
    if (meta.action !== "input-change") return;

    clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(() => {
      runFetch(val);
    }, debounceMs);
  };

  // 🔥 load default saat menu pertama kali dibuka
  const handleMenuOpen = () => {
    if (!async) return;
    if (loadedDefaultRef.current) return;

    loadedDefaultRef.current = true;
    runFetch("");
  };

  const handleClose = () => {
    if (!async) return;

    clearTimeout(debounceRef.current);

    if (controllerRef.current) controllerRef.current.abort();
  };

  useEffect(() => {
    return () => {
      if (controllerRef.current) controllerRef.current.abort();
    };
  }, []);

  return (
    <Select
      value={value}
      onChange={onChange}
      options={async ? asyncOptions : options}
      placeholder={placeholder}
      isClearable={isClearable}
      isMulti={isMulti}
      className={className}
      styles={customStyles}
      onInputChange={handleInput}
      onMenuOpen={handleMenuOpen}
      isLoading={async ? loading : isLoading}
      onMenuClose={handleClose}
      noOptionsMessage={noOptionsMessage}
    />
  );
}
