import React from "react";

// Requires a checkmark and cross icon, using simple span placeholders here.
const InputIcon = ({ label, type = 'text', status = 'none', placeholder }) => {
  const statusIcon =
    status === 'valid'
      ? <span className="text-green-500">✓</span>
      : status === 'invalid'
      ? <span className="text-red-500">✕</span>
      : null;

  return (
    <div className="relative mb-6">
      <label htmlFor={label} className="sr-only">{label}</label>
      <input
        type={type}
        id={label}
        placeholder={placeholder}
        className="w-full py-3 px-4 pl-10 border-b-2 border-gray-300 focus:border-blue-500 focus:outline-none transition"
      />
      <div className="absolute inset-y-0 left-0 flex items-center pl-3">
        {/* Placeholder Icon for User/Email/Lock */}
        <span className="text-gray-400">👤</span>
      </div>
      <div className="absolute inset-y-0 right-0 flex items-center pr-3">
        {statusIcon}
      </div>
    </div>
  );
};

export default InputIcon;