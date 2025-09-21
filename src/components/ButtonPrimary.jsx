import React from 'react';

const ButtonPrimary = ({ 
  children, 
  variant = 'default', 
  onClick, 
  disabled = false, 
  className = '' 
}) => {
  const baseStyles = "px-4 py-2 rounded-md font-medium transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-primary/50";
  
  const variants = {
    default: "bg-primary text-bg hover:bg-primary/90 disabled:bg-primary/50 disabled:cursor-not-allowed",
    secondary: "bg-surface text-text hover:bg-surface/80 disabled:opacity-50 disabled:cursor-not-allowed"
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default ButtonPrimary;