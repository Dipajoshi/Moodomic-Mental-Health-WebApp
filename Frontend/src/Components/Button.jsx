import React from 'react';

const Button = ({ children, onClick, className = '', type = 'button' }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`px-8 py-3 rounded-xl font-semibold text-white bg-[#B192F8] hover:bg-[#24305E] transition duration-300 ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
