import React, { useContext, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AppContext } from '../types';
import { AppButton, AppInput, BackButton } from '../components/ui';
import { logoImg } from '../logoImage';

function BottomSheet({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      className="absolute bottom-0 left-0 right-0 bg-white dark:bg-gray-900 rounded-t-[40px] p-8 pt-10 shadow-[0_-8px_30px_rgba(0,0,0,0.12)] dark:shadow-[0_-8px_30px_rgba(0,0,0,0.4)] z-10 flex flex-col"
    >
      {children}
    </motion.div>
  );
}

// variant: 'welcome' = travel/adventure image, 'university' = campus image, 'default' = Egypt
function BgImage({ variant = 'default' }: { variant?: 'default' | 'welcome' | 'signin' | 'university' }) {
  const src =
    variant === 'welcome'
      ? "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&q=80&w=800"
      : variant === 'signin'
      ? "https://i1-e.pinimg.com/1200x/e0/3b/66/e03b667b8fc88533084eb6240e8e6d88.jpg"
      : variant === 'university'
      ? "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=800"
      : "https://images.unsplash.com/photo-1572252009286-268caa927990?auto=format&fit=crop&q=80&w=800";

  return (
    <div className="absolute inset-0 z-0">
      <img
        src={src}
        alt={variant === 'welcome' ? 'Travel adventure' : variant === 'signin' ? 'Egypt Nile Skyline' : variant === 'university' ? 'University campus' : 'Egypt'}
        className="w-full h-[62%] object-cover"
      />
      <div className="absolute top-0 left-0 right-0 h-[62%] bg-gradient-to-b from-primary/65 via-primary/20 to-transparent" />

      {variant === 'welcome' && (
        <>
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35 }}
            className="absolute top-[36%] left-5 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md rounded-2xl px-3 py-2 shadow-lg flex items-center gap-2"
          >
            <span className="text-base">✈️</span>
            <span className="text-xs font-bold text-primary dark:text-accent">New Adventure</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.55 }}
            className="absolute top-[46%] right-5 bg-primary/90 dark:bg-accent/90 backdrop-blur-md rounded-2xl px-3 py-2 shadow-lg flex items-center gap-2"
          >
            <span className="text-base">🌍</span>
            <span className="text-xs font-bold text-white dark:text-primary">Study Abroad</span>
          </motion.div>
        </>
      )}

      {variant === 'signin' && (
        <>
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35 }}
            className="absolute top-[38%] left-5 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md rounded-2xl px-3 py-2 shadow-lg flex items-center gap-2"
          >
            <span className="text-base">🌊</span>
            <span className="text-xs font-bold text-primary dark:text-accent">Nile View</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.55 }}
            className="absolute top-[48%] right-5 bg-primary/90 dark:bg-accent/90 backdrop-blur-md rounded-2xl px-3 py-2 shadow-lg flex items-center gap-2"
          >
            <span className="text-base">🏙️</span>
            <span className="text-xs font-bold text-white dark:text-primary">Cairo Skyline</span>
          </motion.div>
        </>
      )}
      {variant === 'university' && (
        <div className="absolute top-[38%] left-6 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md rounded-2xl px-3 py-1.5 shadow-lg flex items-center gap-2">
          <span className="text-base">🎓</span>
          <span className="text-xs font-bold text-primary dark:text-accent">Study Abroad</span>
        </div>
      )}
    </div>
  );
}

function GoogleSvg() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M22.56 12.25C22.56 11.47 22.49 10.72 22.36 10H12.24V14.26H18.04C17.79 15.63 17 16.8 15.82 17.58V20.35H19.29C21.32 18.48 22.56 15.62 22.56 12.25Z" fill="#4285F4"/>
      <path d="M12.24 22.75C15.15 22.75 17.58 21.79 19.3 20.35L15.83 17.58C14.89 18.21 13.67 18.59 12.24 18.59C9.48 18.59 7.14 16.73 6.3 14.24H2.7V17.02C4.46 20.51 8.08 22.75 12.24 22.75Z" fill="#34A853"/>
      <path d="M6.3 14.24C6.08 13.61 5.96 12.94 5.96 12.25C5.96 11.56 6.08 10.89 6.3 10.26V7.48H2.7C1.98 8.92 1.56 10.53 1.56 12.25C1.56 13.97 1.98 15.58 2.7 17.02L6.3 14.24Z" fill="#FBBC05"/>
      <path d="M12.24 5.9C13.82 5.9 15.24 6.44 16.36 7.5L19.38 4.49C17.58 2.8 15.15 1.75 12.24 1.75C8.08 1.75 4.46 3.99 2.7 7.48L6.3 10.26C7.14 7.77 9.48 5.9 12.24 5.9Z" fill="#EA4335"/>
    </svg>
  );
}

interface GooglePromptProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (name: string, email: string, avatar: string) => void;
  language: 'english' | 'arabic';
}

export function GooglePrompt({ isOpen, onClose, onSelect, language }: GooglePromptProps) {
  const t = (en: string, ar: string) => language === 'arabic' ? ar : en;
  const [customName, setCustomName] = useState('');
  const [customEmail, setCustomEmail] = useState('');
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [error, setError] = useState('');

  const accounts = [
    {
      name: language === 'arabic' ? 'أحمد عريبي' : 'Ahmed Oriby',
      email: 'ahmed.oriby@gmail.com',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80'
    },
    {
      name: language === 'arabic' ? 'يوسف أحمد' : 'Youssef Ahmed',
      email: 'youssef.ahmed@gmail.com',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80'
    }
  ];

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) {
      setError(t('Please enter your name', 'يرجى إدخال الاسم'));
      return;
    }
    if (!customEmail.trim() || !customEmail.includes('@')) {
      setError(t('Please enter a valid email', 'يرجى إدخال بريد إلكتروني صحيح'));
      return;
    }
    onSelect(customName.trim(), customEmail.trim(), '');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="absolute inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm">
          {/* Backdrop click to close */}
          <div className="absolute inset-0" onClick={onClose} />

          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-full bg-white dark:bg-[#121824] rounded-t-[32px] p-6 shadow-2xl relative z-10 max-h-[85%] flex flex-col font-sans"
          >
            {/* Handle bar */}
            <div className="w-12 h-1 bg-gray-200 dark:bg-gray-800 rounded-full mx-auto mb-6" />

            {/* Google Brand Header */}
            <div className="flex flex-col items-center mb-6">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="mb-3">
                <path d="M22.56 12.25C22.56 11.47 22.49 10.72 22.36 10H12.24V14.26H18.04C17.79 15.63 17 16.8 15.82 17.58V20.35H19.29C21.32 18.48 22.56 15.62 22.56 12.25Z" fill="#4285F4"/>
                <path d="M12.24 22.75C15.15 22.75 17.58 21.79 19.3 20.35L15.83 17.58C14.89 18.21 13.67 18.59 12.24 18.59C9.48 18.59 7.14 16.73 6.3 14.24H2.7V17.02C4.46 20.51 8.08 22.75 12.24 22.75Z" fill="#34A853"/>
                <path d="M6.3 14.24C6.08 13.61 5.96 12.94 5.96 12.25C5.96 11.56 6.08 10.89 6.3 10.26V7.48H2.7C1.98 8.92 1.56 10.53 1.56 12.25C1.56 13.97 1.98 15.58 2.7 17.02L6.3 14.24Z" fill="#FBBC05"/>
                <path d="M12.24 5.9C13.82 5.9 15.24 6.44 16.36 7.5L19.38 4.49C17.58 2.8 15.15 1.75 12.24 1.75C8.08 1.75 4.46 3.99 2.7 7.48L6.3 10.26C7.14 7.77 9.48 5.9 12.24 5.9Z" fill="#EA4335"/>
              </svg>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {t('Sign in with Google', 'تسجيل الدخول باستخدام Google')}
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 text-center">
                {t('to continue to Moghtareb', 'للمتابعة إلى تطبيق مغترب')}
              </p>
            </div>

            <div className="overflow-y-auto flex-1 mb-6 px-1">
              {!showCustomForm ? (
                <div className="flex flex-col gap-3">
                  {accounts.map((acc, idx) => (
                    <button
                      key={idx}
                      onClick={() => onSelect(acc.name, acc.email, acc.avatar)}
                      className="flex items-center gap-3.5 p-3.5 w-full rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 transition-all text-left active:scale-[0.98] cursor-pointer"
                      style={{ direction: language === 'arabic' ? 'rtl' : 'ltr' }}
                    >
                      <img
                        src={acc.avatar}
                        alt=""
                        className="w-11 h-11 rounded-full object-cover border border-gray-200 dark:border-gray-750 shrink-0"
                      />
                      <div className="flex-grow min-w-0">
                        <p className="font-bold text-[15px] text-gray-900 dark:text-white truncate" style={{ textAlign: language === 'arabic' ? 'right' : 'left' }}>{acc.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 truncate" style={{ textAlign: language === 'arabic' ? 'right' : 'left' }}>{acc.email}</p>
                      </div>
                    </button>
                  ))}

                  <button
                    onClick={() => setShowCustomForm(true)}
                    className="flex items-center gap-3.5 p-3.5 w-full rounded-2xl border-2 border-dashed border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 transition-all text-left active:scale-[0.98] cursor-pointer text-primary dark:text-accent font-semibold"
                    style={{ direction: language === 'arabic' ? 'rtl' : 'ltr' }}
                  >
                    <div className="w-11 h-11 rounded-full bg-primary/10 dark:bg-accent/10 flex items-center justify-center text-lg shrink-0">
                      ➕
                    </div>
                    <div className="flex-grow min-w-0" style={{ textAlign: language === 'arabic' ? 'right' : 'left' }}>
                      <p className="text-[15px]">{t('Use another account', 'استخدام حساب آخر')}</p>
                      <p className="text-xs text-gray-400 dark:text-gray-500">{t('Sign in with a custom Google email', 'تسجيل الدخول ببريد إلكتروني مخصص')}</p>
                    </div>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleCustomSubmit} className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-gray-600 dark:text-gray-400 px-1">{t('Name', 'الاسم')}</label>
                    <input
                      type="text"
                      placeholder={t('Enter your full name...', 'أدخل اسمك الكامل...')}
                      value={customName}
                      onChange={e => { setCustomName(e.target.value); setError(''); }}
                      className="w-full rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 py-3 px-4 text-sm text-gray-900 dark:text-white outline-none focus:border-primary dark:focus:border-accent transition-colors"
                      style={{ direction: language === 'arabic' ? 'rtl' : 'ltr' }}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-gray-600 dark:text-gray-400 px-1">{t('Email Address', 'البريد الإلكتروني')}</label>
                    <input
                      type="email"
                      placeholder="your.name@gmail.com"
                      value={customEmail}
                      onChange={e => { setCustomEmail(e.target.value); setError(''); }}
                      className="w-full rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 py-3 px-4 text-sm text-gray-900 dark:text-white outline-none focus:border-primary dark:focus:border-accent transition-colors"
                      style={{ direction: language === 'arabic' ? 'rtl' : 'ltr' }}
                    />
                  </div>

                  {error && <p className="text-red-500 text-xs px-1">{error}</p>}

                  <div className="flex gap-3 mt-2">
                    <button
                      type="button"
                      onClick={() => { setShowCustomForm(false); setError(''); }}
                      className="flex-1 py-3 border border-gray-200 dark:border-gray-800 rounded-2xl font-semibold text-gray-700 dark:text-gray-300 text-sm active:scale-95 transition-transform"
                    >
                      {t('Cancel', 'إلغاء')}
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-3 bg-primary dark:bg-accent text-white dark:text-primary rounded-2xl font-bold text-sm active:scale-95 transition-transform"
                    >
                      {t('Confirm', 'تأكيد')}
                    </button>
                  </div>
                </form>
              )}
            </div>

            <p className="text-[11px] text-gray-400 dark:text-gray-500 text-center leading-relaxed">
              {t(
                'To continue, Google will share your name, email address, profile picture, and language preference with Moghtareb.',
                'للمتابعة، ستشارك Google اسمك وعنوان بريدك الإلكتروني وصورتك الشخصية ولغتك المفضلة مع تطبيق مغترب.'
              )}
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function Welcome() {
  const { navigate, language } = useContext(AppContext);
  const t = (en: string, ar: string) => language === 'arabic' ? ar : en;

  return (
    <div className="absolute inset-0 bg-background">
      <BgImage variant="welcome" />
      {/* Logo on top of image */}
      <div className="absolute top-12 left-0 right-0 flex justify-center z-10">
        <img src={logoImg} alt="Mughtareb" className="h-14 w-auto brightness-0 invert drop-shadow-lg" />
      </div>
      <BottomSheet>
        <h1 className="text-[26px] font-bold text-gray-900 dark:text-white leading-tight mb-3">
          {language === 'arabic'
            ? <> مرحبًا في <span className="text-accent">رفيق سفرك</span> الجديد</>
            : <>Welcome to your <span className="text-accent">new companion</span></>}
        </h1>
        <p className="text-gray-400 dark:text-gray-400 text-[14px] leading-relaxed mb-8">
          {language === 'arabic'
            ? <>سجّل دخولك ودع <span className="font-cairo font-bold text-accent">مغترب</span> يبسّط لك الأمور</>
            : <>Sign up or sign in, and let <span className="font-cairo font-bold text-accent">مغترب</span> guide your way</>}
        </p>
        <AppButton onPress={() => navigate('SignUp')} className="mb-4">{t('Create Account', 'إنشاء حساب')}</AppButton>
        <AppButton onPress={() => navigate('SignIn')} variant="outline">{t('Sign In', 'تسجيل الدخول')}</AppButton>
        <div className="flex gap-2 justify-center mt-8">
          {[0,1,2].map(i => (
            <div key={i} className={`h-2 rounded-full ${i === 2 ? 'w-6 bg-primary dark:bg-accent' : 'w-2 bg-gray-200 dark:bg-gray-800'}`} />
          ))}
        </div>
      </BottomSheet>
    </div>
  );
}

export function SignIn() {
  const { navigate, replace, setUser, language } = useContext(AppContext);
  const t = (en: string, ar: string) => language === 'arabic' ? ar : en;
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showGoogle, setShowGoogle] = useState(false);

  const handleSignIn = () => {
    if (!email.trim()) { setError(t('Please enter your email or phone', 'أدخل البريد الإلكتروني أو رقم الهاتف')); return; }
    if (!password.trim()) { setError(t('Please enter your password', 'أدخل كلمة المرور')); return; }
    const namePart = email.includes('@') ? email.split('@')[0] : email;
    const formattedName = namePart.charAt(0).toUpperCase() + namePart.slice(1);
    const isEmail = email.includes('@');
    setUser({
      name: formattedName,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80',
      email: isEmail ? email.trim() : `${namePart.toLowerCase()}@example.com`,
      phone: !isEmail ? email.trim() : '',
      authMethod: 'email',
      city: 'Tanta'
    });
    replace('Home');
  };

  const handleGoogleSignInSelect = (name: string, email: string, avatar: string) => {
    setUser({
      name,
      avatar: avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80',
      email,
      phone: '',
      authMethod: 'google',
      city: 'Tanta'
    });
    replace('Home');
  };

  return (
    <div className="absolute inset-0 bg-background">
      <BgImage variant="signin" />
      <div className={`absolute top-12 ${language === 'arabic' ? 'right-4' : 'left-4'} z-20`}>
        <div className="bg-white/30 backdrop-blur-sm rounded-full w-10 h-10 flex items-center justify-center" onClick={() => navigate('Welcome')}>
          <BackButton />
        </div>
      </div>
      <BottomSheet>
        <h1 className="text-[26px] font-bold text-gray-900 dark:text-white mb-6">{t('Welcome Back!', 'مرحبًا بعودتك!')}</h1>
        <div className="flex flex-col gap-4 mb-3">
          <AppInput label={t('Email or Phone', 'البريد الإلكتروني أو الهاتف')} placeholder={t('Enter email or phone...', 'أدخل البريد أو الهاتف...')} value={email} onChange={v => { setEmail(v); setError(''); }} />
          <AppInput label={t('Password', 'كلمة المرور')} type="password" placeholder="••••••••" value={password} onChange={v => { setPassword(v); setError(''); }} />
        </div>
        {error && <p className="text-red-500 text-sm mb-2 px-1">{error}</p>}
        <div className={`flex ${language === 'arabic' ? 'justify-start' : 'justify-end'} mb-6`}>
          <button onClick={() => navigate('ForgotPassword')} className="text-sm font-semibold text-primary dark:text-accent hover:underline">
            {t('Forgot password?', 'نسيت كلمة المرور؟')}
          </button>
        </div>
        <AppButton onPress={handleSignIn} className="mb-5">{t('Sign In', 'تسجيل الدخول')}</AppButton>
        <div className="relative flex items-center justify-center mb-5">
          <div className="absolute border-t border-gray-200 dark:border-gray-800 w-full" />
          <span className="bg-white dark:bg-gray-900 px-3 text-sm text-gray-400 dark:text-gray-500 relative z-10">{t('Or', 'أو')}</span>
        </div>
        <AppButton variant="outline" onPress={() => setShowGoogle(true)}>
          <GoogleSvg />{t('Continue with Google', 'المتابعة بـ Google')}
        </AppButton>
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-5">
          {t("Don't have an account? ", 'ليس لديك حساب؟ ')}
          <button onClick={() => navigate('SignUp')} className="text-primary dark:text-accent font-bold">{t('Sign up', 'إنشاء حساب')}</button>
        </p>
      </BottomSheet>
      <GooglePrompt
        isOpen={showGoogle}
        onClose={() => setShowGoogle(false)}
        onSelect={handleGoogleSignInSelect}
        language={language}
      />
    </div>
  );
}

export function SignUp() {
  const { navigate, replace, setUser, language } = useContext(AppContext);
  const t = (en: string, ar: string) => language === 'arabic' ? ar : en;
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showGoogle, setShowGoogle] = useState(false);

  const handleSignUp = () => {
    if (!name.trim()) { setError(t('Please enter your full name', 'أدخل اسمك الكامل')); return; }
    if (!phone.trim()) { setError(t('Please enter your phone number', 'أدخل رقم هاتفك')); return; }
    if (!password.trim() || password.length < 6) { setError(t('Password must be at least 6 characters', 'كلمة المرور يجب أن تكون 6 أحرف على الأقل')); return; }
    setUser({
      name: name.trim(),
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80',
      phone: `+20 ${phone.trim()}`,
      email: `${name.trim().toLowerCase().replace(/\s+/g, '')}@example.com`,
      authMethod: 'email'
    });
    replace('ChooseCity');
  };

  const handleGoogleSignUpSelect = (name: string, email: string, avatar: string) => {
    setUser({
      name,
      avatar: avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80',
      email,
      phone: '',
      authMethod: 'google'
    });
    replace('ChooseCity');
  };

  return (
    <div className="absolute inset-0 bg-background">
      <BgImage variant="university" />
      <div className={`absolute top-14 ${language === 'arabic' ? 'right-4' : 'left-4'} z-20 flex bg-white/70 dark:bg-gray-900/70 backdrop-blur-md rounded-full pr-4 p-1 items-center shadow-lg active:scale-95 cursor-pointer`} onClick={() => navigate('Welcome')}>
        <BackButton />
        <span className={`font-semibold text-gray-800 dark:text-gray-200 text-sm ${language === 'arabic' ? 'mr-1' : '-ml-1'}`}>{t('Back', 'رجوع')}</span>
      </div>
      <BottomSheet>
        <h1 className="text-[26px] font-bold text-gray-900 dark:text-white mb-6">{t('Create Account', 'إنشاء حساب جديد')}</h1>
        <div className="flex flex-col gap-4 mb-3">
          <AppInput label={t('Full Name', 'الاسم الكامل')} placeholder={t('Your name...', 'اسمك...')} value={name} onChange={v => { setName(v); setError(''); }} />
          <div className="flex flex-col gap-1.5 w-full">
            <label className="text-sm font-semibold text-gray-900 dark:text-gray-100">{t('Phone Number', 'رقم الهاتف')}</label>
            <div className={`flex border border-gray-300 dark:border-gray-800 rounded-[20px] overflow-hidden bg-white dark:bg-[#121824] focus-within:border-primary dark:focus-within:border-accent focus-within:ring-1 focus-within:ring-primary dark:focus-within:ring-accent transition-colors ${language === 'arabic' ? 'flex-row-reverse' : ''}`}>
              <div className={`flex items-center gap-2 px-3 py-4 ${language === 'arabic' ? 'border-l' : 'border-r'} border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/30`}>
                <span className="text-lg">🇪🇬</span>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">+20</span>
              </div>
              <input type="tel" placeholder="1XX XXX XXXX" value={phone} onChange={e => { setPhone(e.target.value); setError(''); }} className="flex-1 px-4 py-4 text-sm text-gray-900 dark:text-white bg-transparent focus:outline-none" />
            </div>
          </div>
          <AppInput label={t('Password', 'كلمة المرور')} type="password" placeholder="••••••••" value={password} onChange={v => { setPassword(v); setError(''); }} />
        </div>
        {error && <p className="text-red-500 text-sm mb-2 px-1">{error}</p>}
        <AppButton onPress={handleSignUp} className="mb-5 mt-2">{t('Sign Up', 'إنشاء الحساب')}</AppButton>
        <div className="relative flex items-center justify-center mb-5">
          <div className="absolute border-t border-gray-200 dark:border-gray-800 w-full" />
          <span className="bg-white dark:bg-gray-900 px-3 text-sm text-gray-400 dark:text-gray-500 relative z-10">{t('Or', 'أو')}</span>
        </div>
        <AppButton variant="outline" onPress={() => setShowGoogle(true)}>
          <GoogleSvg />{t('Continue with Google', 'المتابعة بـ Google')}
        </AppButton>
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-5">
          {t('Already have an account? ', 'لديك حساب بالفعل؟ ')}
          <button onClick={() => navigate('SignIn')} className="text-primary dark:text-accent font-bold">{t('Sign in', 'تسجيل الدخول')}</button>
        </p>
      </BottomSheet>
      <GooglePrompt
        isOpen={showGoogle}
        onClose={() => setShowGoogle(false)}
        onSelect={handleGoogleSignUpSelect}
        language={language}
      />
    </div>
  );
}

export function ForgotPassword() {
  const { navigate, language } = useContext(AppContext);
  const t = (en: string, ar: string) => language === 'arabic' ? ar : en;
  const [contact, setContact] = useState('');

  return (
    <div className="absolute inset-0 bg-background flex flex-col pt-12 px-6">
      <div className="flex items-center gap-2 mb-6"><BackButton /></div>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{t('Forgot Password', 'نسيت كلمة المرور')}</h1>
      <p className="text-gray-500 dark:text-gray-400 text-sm mb-8">{t('Enter your email or phone to receive a reset code', 'أدخل بريدك الإلكتروني أو هاتفك لاستلاف رمز الاستعادة')}</p>
      <div className="w-full h-44 flex justify-center items-center mb-8">
        <div className="w-32 h-32 bg-primary/10 dark:bg-accent/10 rounded-full flex items-center justify-center">
          <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary dark:text-accent"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
        </div>
      </div>
      <div className="flex flex-col gap-6 w-full">
        <AppInput label={t('Email or Phone', 'البريد أو الهاتف')} placeholder={t('Enter here...', 'أدخل هنا...')} value={contact} onChange={setContact} />
        <AppButton onPress={() => navigate('Verification')}>{t('Send Code', 'إرسال الرمز')}</AppButton>
      </div>
    </div>
  );
}

export function Verification() {
  const { navigate, language } = useContext(AppContext);
  const t = (en: string, ar: string) => language === 'arabic' ? ar : en;
  const [codes, setCodes] = useState(['', '', '', '']);
  const refs = [React.useRef<HTMLInputElement>(null), React.useRef<HTMLInputElement>(null), React.useRef<HTMLInputElement>(null), React.useRef<HTMLInputElement>(null)];

  const handleChange = (val: string, idx: number) => {
    const next = [...codes]; next[idx] = val;
    setCodes(next);
    if (val && idx < 3) refs[idx + 1].current?.focus();
  };

  return (
    <div className="absolute inset-0 bg-background flex flex-col pt-12 px-6">
      <div className="flex items-center gap-2 mb-6"><BackButton /></div>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{t('Verification', 'التحقق')}</h1>
      <p className="text-gray-500 dark:text-gray-400 text-sm mb-10">{t('Enter the 4-digit code sent to your phone', 'أدخل الرمز المكون من 4 أرقام المرسل إلى هاتفك')}</p>
      <div className={`flex justify-center gap-4 mb-10 ${language === 'arabic' ? 'flex-row-reverse' : ''}`}>
        {codes.map((c, i) => (
          <div key={i} className={`w-16 h-16 rounded-2xl border-2 flex items-center justify-center shadow-sm transition-all ${c ? 'border-primary dark:border-accent bg-primary/5 dark:bg-accent/5' : 'border-gray-200 dark:border-gray-800 bg-white dark:bg-[#121824]'}`}>
            <input
              ref={refs[i]}
              type="text" inputMode="numeric" maxLength={1}
              value={c}
              onChange={e => handleChange(e.target.value.replace(/\D/,''), i)}
              onKeyDown={e => { if (e.key === 'Backspace' && !c && i > 0) refs[i-1].current?.focus(); }}
              className="w-full h-full text-center text-2xl font-bold bg-transparent outline-none text-primary dark:text-accent"
            />
          </div>
        ))}
      </div>
      <AppButton onPress={() => navigate('ResetPassword')}>{t('Verify', 'تحقق')}</AppButton>
      <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-5">
        {t("Didn't receive a code? ", 'لم تستلم الرمز؟ ')}
        <button className="text-primary dark:text-accent font-bold">{t('Resend', 'إعادة إرسال')}</button>
      </p>
    </div>
  );
}

export function ResetPassword() {
  const { replace, language } = useContext(AppContext);
  const t = (en: string, ar: string) => language === 'arabic' ? ar : en;
  const [pw, setPw] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');

  const handleReset = () => {
    if (pw.length < 6) { setError(t('Password must be at least 6 characters', 'كلمة المرور يجب أن تكون 6 أحرف')); return; }
    if (pw !== confirm) { setError(t('Passwords do not match', 'كلمتا المرور غير متطابقتين')); return; }
    replace('SignIn');
  };

  return (
    <div className="absolute inset-0 bg-background flex flex-col pt-12 px-6">
      <div className="flex items-center gap-2 mb-6"><BackButton /></div>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{t('New Password', 'كلمة المرور الجديدة')}</h1>
      <p className="text-gray-500 dark:text-gray-400 text-sm mb-8">{t('Create a strong new password', 'أنشئ كلمة مرور قوية جديدة')}</p>
      <div className="flex flex-col gap-5 mb-3">
        <AppInput label={t('New Password', 'كلمة المرور الجديدة')} type="password" placeholder="••••••••" value={pw} onChange={v => { setPw(v); setError(''); }} />
        <AppInput label={t('Confirm Password', 'تأكيد كلمة المرور')} type="password" placeholder="••••••••" value={confirm} onChange={v => { setConfirm(v); setError(''); }} />
      </div>
      {error && <p className="text-red-500 text-sm mb-3 px-1">{error}</p>}
      {pw.length > 0 && (
        <div className="flex gap-1 mb-6 px-1">
          {[1,2,3,4].map(i => (
            <div key={i} className={`flex-1 h-1.5 rounded-full transition-all ${pw.length >= i * 2 ? i <= 2 ? 'bg-red-400' : i === 3 ? 'bg-yellow-400' : 'bg-green-500' : 'bg-gray-200 dark:bg-gray-800'}`} />
          ))}
        </div>
      )}
      <AppButton onPress={handleReset}>{t('Reset Password', 'إعادة تعيين كلمة المرور')}</AppButton>
    </div>
  );
}
