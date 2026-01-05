import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className, ...props }) => {
  const baseStyles = "px-10 py-5 rounded-2xl font-black text-xl transition-all duration-300 transform hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-glow-blue hover:from-blue-500 hover:to-blue-400",
    secondary: "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-glow-indigo hover:from-indigo-500 hover:to-purple-500",
    outline: "border-3 border-blue-600 text-blue-600 hover:bg-blue-50 bg-white"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className || ''}`} {...props}>
      {children}
    </button>
  );
};

export default Button;