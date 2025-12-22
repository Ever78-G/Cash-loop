

import { useState } from "react";

const InputWithIcon = ({
  label,
  icon,                // icono izquierdo
  passwordIconShow,    // icono ojo abierto
  passwordIconHide,    // icono ojo cerrado
  type = "text",
  name,
  placeholder,
  value,
  onChange,
  classNameLabel = "",
  classNameInput = "",
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";

  return (
    <label
      className={`flex flex-col gap-2 text-[#D9ED92] font-sans ${classNameLabel}`}
    >
      {label}

      <div className="relative">
        <input
          className={`w-full rounded-md pl-16 ${
            isPassword ? "pr-12" : "pr-3"
          } py-3 focus:outline-none focus:ring-2 focus:ring-[#184E77] text-black ${classNameInput}`}
          type={isPassword && showPassword ? "text" : type}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
        />

        {/* Icono izquierdo */}
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">
          {icon}
        </span>

        {/* Icono ojo (solo password) */}
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#184E77]"
          >
            {showPassword ? passwordIconHide : passwordIconShow}
          </button>
        )}
      </div>
    </label>
  );
};

export default InputWithIcon;
