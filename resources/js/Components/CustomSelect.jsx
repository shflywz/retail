import React, { useEffect, useRef, useState, useCallback } from "react";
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
  noOptionsMessage,

  // portal props
  menuPortalTarget = document.body, // default ke body
  menuShouldBlockScroll = false,
}) {
  const [asyncOptions, setAsyncOptions] = useState([]);
  const [loading, setLoading] = useState(false);

  const controllerRef = useRef(null);      // untuk abort fetch baru
  const debounceRef = useRef(null);        // untuk debounce input
  const loadedDefaultRef = useRef(false);  // flag load default pertama kali
  const cacheRef = useRef({});             // cache query → results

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
    menu: (p) => ({ ...p, fontSize: "0.875rem", zIndex: 9999 }), // zIndex tinggi
    menuPortal: (p) => ({ ...p, zIndex: 9999 }), // penting untuk portal
    dropdownIndicator: (p) => ({ ...p, padding: 4 }),
    indicatorSeparator: () => ({ display: "none" }),
  };

  // 🔥 fetch data dengan cache + abort-safe
  const runFetch = useCallback(
    async (keyword) => {
      if (!async) return;

      // pakai cache kalau ada
      if (cacheRef.current[keyword]) {
        setAsyncOptions(cacheRef.current[keyword]);
        return;
      }

      // abort request sebelumnya kalau ada
      if (controllerRef.current) {
        controllerRef.current.abort();
      }
      const controller = new AbortController();
      controllerRef.current = controller;

      setLoading(true);
      try {
        const result = await loadOptions(keyword ?? "", controller.signal);
        const data = result || [];
        cacheRef.current[keyword] = data; // simpan di cache
        setAsyncOptions(data);
      } catch (err) {
        if (err.name !== "AbortError") console.error(err);
      } finally {
        setLoading(false);
      }
    },
    [async, loadOptions]
  );

  // handle input typing + debounce
  const handleInput = (val, meta) => {
    if (onInputChange) onInputChange(val, meta);
    if (!async) return;
    if (meta.action !== "input-change") return;

    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      runFetch(val);
    }, debounceMs);
  };

  // load default saat menu pertama kali dibuka
  const handleMenuOpen = () => {
    if (!async) return;
    if (loadedDefaultRef.current) return;

    loadedDefaultRef.current = true;
    runFetch(""); // load options default
  };

  // handle close → hanya clear debounce, jangan abort fetch
  const handleClose = () => {
    if (!async) return;
    clearTimeout(debounceRef.current);
  };

  // cleanup saat unmount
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
      // Portal props
      menuPortalTarget={menuPortalTarget}
      menuShouldBlockScroll={menuShouldBlockScroll}
      menuPosition="fixed" // gunakan fixed agar posisi akurat saat scroll
    />
  );
}