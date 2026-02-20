import React from "react";
import Icon from "@mdi/react";

export default function ActionButtonsCircle({
  icon,
  onClick,
  size = "md",
  bg = "bg-gray-100",
  color = "text-gray-600",
  hover = "hover:bg-gray-200",
  active = "active:scale-95",
  disabled = false,
  shadow = "shadow-inner",
  ring = "",
  className = "",
}) {
  const sizeMap = {
    xs: "w-7 h-7",
    sm: "w-9 h-9",
    md: "w-11 h-11",
    lg: "w-14 h-14",
    xl: "w-16 h-16",
  };

  const iconSizeMap = {
    xs: 0.55,
    sm: 0.7,
    md: 0.85,
    lg: 1.05,
    xl: 1.25,
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        flex items-center justify-center rounded-full
        transition-all duration-200 ease-out
        active:brightness-95
        ${sizeMap[size]}
        ${bg}
        ${color}
        ${hover}
        ${active}
        ${shadow}
        ${ring}
        ${disabled ? "opacity-40 cursor-not-allowed" : ""}
        ${className}
      `}
    >
      {icon && <Icon path={icon} size={iconSizeMap[size]} />}
    </button>
  );
}