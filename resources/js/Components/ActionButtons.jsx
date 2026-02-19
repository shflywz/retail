// Components/ActionButtons.jsx
import React from "react";
import Icon from "@mdi/react";

export default function ActionButtons({ buttons = [], size = "medium" }) {
  const sizeMap = {
    small: "px-3 py-1 text-sm",
    medium: "px-4 py-2 text-base",
    large: "px-5 py-3 text-lg",
  };

  const iconSizeMap = {
    small: 0.7,
    medium: 0.9,
    large: 1.1,
  };

  return (
    <>
      {buttons.map((btn, index) => (
        <button
          key={index}
          onClick={btn.onClick}
          disabled={btn.disabled || false}
          className={`
            flex items-center gap-2 rounded-2xl font-medium
            transition-all duration-200 shadow-md
            ${sizeMap[size]}
            ${btn.color === "primary" ? "bg-brand text-white hover:brightness-110" : ""}
            ${btn.color === "secondary" ? "bg-gray-300 text-gray-700 hover:bg-gray-400" : ""}
            ${btn.color === "success" ? "bg-green-500 text-white hover:brightness-110" : ""}
            ${btn.color === "danger" ? "bg-red-500 text-white hover:brightness-110" : ""}
            ${btn.disabled ? "opacity-50 cursor-not-allowed" : ""}
          `}
        >
          {btn.icon && <Icon path={btn.icon} size={iconSizeMap[size]} />}
          <span>{btn.label}</span>
        </button>
      ))}
    </>
  );
}
