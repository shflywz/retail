// components/CustomSelect.jsx
import React from "react";
import Select from "react-select";

export default function CustomSelect({
  value,
  onChange,
  options = [],
  placeholder = "Select...",
  isClearable = false,
  isMulti = false,
  className = "",
}) {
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
      cursor: "pointer",
    }),
    valueContainer: (provided) => ({
      ...provided,
      padding: isMulti ? "2px 6px" : "0 6px",
      display: "flex",
      flexWrap: isMulti ? "wrap" : "nowrap",
      gap: isMulti ? 4 : 0,
    }),
    singleValue: (provided) => ({
      ...provided,
      color: "var(--iv-text-body)",
      margin: 0,
    }),
    multiValue: (provided) => ({
      ...provided,
      backgroundColor: "var(--iv-bg-muted)",
      borderRadius: 4,
      padding: "2px 4px",
      margin: "2px 2px 2px 0",
      display: "flex",
      alignItems: "center",
    }),
    placeholder: (provided) => ({
      ...provided,
      color: "var(--iv-text-placeholder)",
      margin: 0,
    }),
    input: (provided) => ({
      ...provided,
      margin: 0,
      padding: 0,
      color: "var(--iv-text-body)",
      flex: 1,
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
      isMulti={isMulti}
      className={className}
      styles={customStyles}
    />
  );
}
