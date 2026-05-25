import React from 'react';
import { ChevronLeft, Eye, EyeOff } from 'lucide-react';
import { AppContext } from '../types';

export function AppButton({ 
  children, 
  onPress, 
  variant = 'primary', 
  className = '' 
}: { 
  children: React.ReactNode; 
  onPress: () => void; 
  variant?: 'primary' | 'outline' | 'ghost' | 'white';
  className?: string;
}) {
  const base = "w-full rounded-full py-4 font-semibold text-center transition-all disabled:opacity-50 active:scale-95 flex items-center justify-center gap-2";
  const variants = {
    primary: "bg-primary text-white hover:bg-opacity-90",
    outline: "border border-gray-300 text-gray-700 bg-transparent hover:bg-gray-50",
    white: "bg-white text-primary hover:bg-gray-50",
    ghost: "bg-transparent text-primary hover:bg-gray-100",
  };
  
  return (
    <button onClick={onPress} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
}

export function AppInput({
  label,
  placeholder,
  type = 'text',
  value,
  onChange,
  icon
}: {
  label: string;
  placeholder: string;
  type?: string;
  value?: string;
  onChange?: (val: string) => void;
  icon?: React.ReactNode;
}) {
  const [showPwd, setShowPwd] = React.useState(false);
  const isPwd = type === 'password';

  return (
    <div className="flex flex-col gap-1.5 w-full">
      <label className="text-sm font-semibold text-gray-900">{label}</label>
      <div className="relative">
        <input 
          type={isPwd && showPwd ? 'text' : type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          className="w-full rounded-[20px] border border-gray-300 px-5 py-[18px] text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors bg-white"
        />
        {isPwd && (
          <button 
            type="button"
            onClick={() => setShowPwd(!showPwd)} 
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            {showPwd ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}
        {!isPwd && icon && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}

export function BackButton() {
  const { goBack, language } = React.useContext(AppContext);
  return (
    <button 
      onClick={goBack} 
      className={`w-10 h-10 rounded-full flex items-center justify-center -ml-2 text-gray-800 hover:bg-gray-100 transition-colors ${language === 'arabic' ? 'rotate-180' : ''}`}
    >
      <ChevronLeft size={24} />
    </button>
  );
}
