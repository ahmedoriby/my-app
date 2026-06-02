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
    primary: "bg-primary dark:bg-accent dark:text-primary text-white hover:bg-opacity-90",
    outline: "border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 bg-transparent hover:bg-gray-50 dark:hover:bg-gray-900",
    white: "bg-white dark:bg-gray-800 text-primary dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700",
    ghost: "bg-transparent text-primary dark:text-accent hover:bg-gray-100 dark:hover:bg-gray-800",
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
      <label className="text-sm font-semibold text-gray-900 dark:text-gray-100">{label}</label>
      <div className="relative">
        <input 
          type={isPwd && showPwd ? 'text' : type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          className="w-full rounded-[20px] border border-gray-300 dark:border-gray-800 px-5 py-[18px] text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-primary dark:focus:border-accent focus:ring-1 focus:ring-primary dark:focus:ring-accent transition-colors bg-white dark:bg-[#121824]"
        />
        {isPwd && (
          <button 
            type="button"
            onClick={() => setShowPwd(!showPwd)} 
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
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

export function BackButton({ onClick, className = '' }: { onClick?: (e: React.MouseEvent) => void; className?: string }) {
  const { goBack, language } = React.useContext(AppContext);
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onClick) {
      onClick(e);
    } else {
      goBack();
    }
  };

  return (
    <button 
      onClick={handleClick} 
      className={`w-10 h-10 rounded-full flex items-center justify-center -ml-2 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors ${language === 'arabic' ? 'rotate-180' : ''} ${className}`}
    >
      <ChevronLeft size={24} />
    </button>
  );
}
