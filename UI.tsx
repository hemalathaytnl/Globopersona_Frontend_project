
import React from 'react';

export const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => (
  <div className={`bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden ${className}`}>
    {children}
  </div>
);

export const Button: React.FC<{ 
  children: React.ReactNode; 
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
}> = ({ children, variant = 'primary', className = "", onClick, disabled }) => {
  const base = "px-4 py-2.5 rounded-xl font-medium transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed text-sm";
  const variants = {
    primary: "bg-teal-600 text-white hover:bg-teal-700 shadow-sm hover:shadow-md",
    secondary: "bg-slate-800 text-white hover:bg-slate-900",
    outline: "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50",
    ghost: "bg-transparent text-slate-500 hover:bg-slate-100 hover:text-slate-900",
    danger: "bg-rose-50 text-rose-600 hover:bg-rose-100 border border-rose-100"
  };
  
  return (
    <button onClick={onClick} disabled={disabled} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

export const Badge: React.FC<{ children: React.ReactNode; color?: string; className?: string }> = ({ children, color = "bg-slate-100 text-slate-600", className = "" }) => (
  <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${color} ${className}`}>
    {children}
  </span>
);

export const Input: React.FC<{ 
  label?: string; 
  type?: string; 
  placeholder?: string; 
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  className?: string;
  rows?: number;
  isSelect?: boolean;
  options?: string[];
  helperText?: string;
}> = ({ label, type = "text", placeholder, value, onChange, className = "", rows, isSelect, options, helperText }) => (
  <div className="space-y-1.5">
    {label && <label className="text-sm font-bold text-slate-700">{label}</label>}
    {isSelect ? (
      <select 
        value={value} 
        onChange={onChange}
        className={`w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-teal-500 transition-all appearance-none ${className}`}
      >
        {options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
      </select>
    ) : rows ? (
      <textarea 
        rows={rows} 
        placeholder={placeholder} 
        value={value} 
        onChange={onChange}
        className={`w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-teal-500 transition-all resize-none ${className}`}
      />
    ) : (
      <input 
        type={type} 
        placeholder={placeholder} 
        value={value} 
        onChange={onChange}
        className={`w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-teal-500 transition-all ${className}`}
      />
    )}
    {helperText && <p className="text-xs text-slate-400">{helperText}</p>}
  </div>
);
