// components/CustomSelect.jsx
import React from "react";
import Select from "react-select";

export default function CustomSelect({
  value,
  onChange,
  options = [],
  placeholder = "Select...",
  isClearable = false,
  className = "",
}) {
  // custom styles agar mirip form-underline
  const customStyles = {
    control: (provided, state) => ({
      ...provided,
      border: "none",
      borderBottom: state.isFocused
        ? "2px solid var(--iv-action-focus-ring)"
        : "1px solid var(--iv-border-base)",
      borderRadius: 0,
      background: "transparent",
      boxShadow: "none",
      minHeight: 38,
      padding: "0 4px",
    }),
    singleValue: (provided) => ({
      ...provided,
      color: "var(--iv-text-body)",
    }),
    placeholder: (provided) => ({
      ...provided,
      color: "var(--iv-text-placeholder)",
    }),
    menu: (provided) => ({
      ...provided,
      fontSize: "0.875rem",
    }),
    dropdownIndicator: (provided) => ({
      ...provided,
      padding: 4,
    }),
    indicatorSeparator: () => ({ display: "none" }),
  };

  return (
    <Select
      value={value}
      onChange={onChange}
      options={options}
      placeholder={placeholder}
      isClearable={isClearable}
      className={className}
      styles={customStyles}
    />
  );
}
