import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Screen, AppContext, UserData, Place, ChatContact, Facility, HousingListing } from './types';
import { Splash, Onboarding } from './screens/OnboardingScreens';
import { Welcome, SignIn, SignUp, ForgotPassword, Verification, ResetPassword } from './screens/AuthScreens';
import { ChooseCity, Success, Home, Profile, Housing, PublicFacilities, FacilityDetails, PersonalData, SavedHousing, EditProfile, PlaceDetails, ChatList, ChatWindow, HousingDetails, AddListing } from './screens/MainScreens';

const DEFAULT_LISTINGS: HousingListing[] = [
  // Tanta
  {
    title: 'Modern Studio Apartment', titleAr: 'شقة استوديو حديثة',
    location: 'Saied street, Tanta', locationAr: 'شارع سعيد، طنطا',
    price: 'EGP 3,000', priceAr: '٣,٠٠٠ ج.م',
    beds: 1, baths: 1, type: 'Apartment',
    img: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&q=80',
    city: 'Tanta',
    ownerName: 'Ahmed Hassan',
    ownerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    descriptionEn: 'A comfortable and well-maintained unit in a prime location. Fully furnished with modern amenities including air conditioning, washing machine, and high-speed internet. Close to public transport and supermarkets.',
    descriptionAr: 'وحدة مريحة ومُعتنى بها في موقع متميز. مفروشة بالكامل بمرافق حديثة تشمل تكييف وغسالة وإنترنت عالي السرعة. قريبة من وسائل المواصلات والسوبر ماركت.',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Saied+street%2C+Tanta'
  },
  {
    title: 'Shared Room for Students', titleAr: 'غرفة مشتركة للطلاب',
    location: 'Moheb, Tanta', locationAr: 'محب، طنطا',
    price: 'EGP 800', priceAr: '٨٠٠ ج.م',
    beds: 2, baths: 1, type: 'Shared',
    img: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=600&q=80',
    city: 'Tanta',
    ownerName: 'Sara Mohamed',
    ownerAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    descriptionEn: 'Shared room for students close to facilities and Tanta University. Highly affordable and comfortable.',
    descriptionAr: 'غرفة مشتركة للطلاب بالقرب من المرافق وجامعة طنطا. مريحة ومناسبة جداً من حيث التكلفة.',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Moheb%2C+Tanta'
  },
  {
    title: 'Cozy Single Room', titleAr: 'غرفة مفردة مريحة',
    location: 'Galaa, Tanta', locationAr: 'الجلاء، طنطا',
    price: 'EGP 1,200', priceAr: '١,٢٠٠ ج.م',
    beds: 1, baths: 1, type: 'Room',
    img: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=600&q=80',
    city: 'Tanta',
    ownerName: 'Mohamed Hassan',
    ownerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    descriptionEn: 'Single quiet room for rent. Quiet residential district with great services nearby.',
    descriptionAr: 'غرفة هادئة ومفردة للإيجار. حي سكني هادئ مع خدمات ممتازة متوفرة في الجوار.',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Galaa%2C+Tanta'
  },
  {
    title: 'Luxury Male Housing', titleAr: 'سكن شباب فاخر',
    location: 'Nadi, Tanta', locationAr: 'النادي، طنطا',
    price: 'EGP 1,500', priceAr: '١,٥٠٠ ج.م',
    beds: 3, baths: 2, type: 'Shared',
    img: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&q=80',
    city: 'Tanta',
    ownerName: 'Khalid Nabil',
    ownerAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
    descriptionEn: 'Luxury shared room setup with premium facilities, smart TV, fast WiFi, and air conditioning.',
    descriptionAr: 'سكن شباب مشترك فاخر مزود بمرافق ممتازة، شاشة ذكية، إنترنت فائق السرعة، وتكييف.',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Nadi%2C+Tanta'
  },
  // Cairo
  {
    title: 'Downtown Apartment', titleAr: 'شقة في وسط البلد',
    location: 'Tahrir Sq, Cairo', locationAr: 'ميدان التحرير، القاهرة',
    price: 'EGP 6,000', priceAr: '٦,٠٠٠ ج.م',
    beds: 2, baths: 1, type: 'Apartment',
    img: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&q=80',
    city: 'Cairo',
    ownerName: 'Ahmed Hassan',
    ownerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    descriptionEn: 'Vibrant, beautiful downtown apartment with two master bedrooms, fully equipped kitchen, and balcony.',
    descriptionAr: 'شقة وسط البلد حيوية وجميلة تحتوي على غرفتين رئيسيتين، مطبخ مجهز بالكامل، وشرفة ذات إطلالة رائعة.',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Tahrir+Sq%2C+Cairo'
  },
  {
    title: 'Shared Room', titleAr: 'غرفة مشتركة',
    location: 'Dokki, Cairo', locationAr: 'الدقي، القاهرة',
    price: 'EGP 1,500', priceAr: '١,٥٠٠ ج.م',
    beds: 2, baths: 1, type: 'Shared',
    img: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=600&q=80',
    city: 'Cairo',
    ownerName: 'Sara Mohamed',
    ownerAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    descriptionEn: 'Shared room near Cairo university. Air-conditioned, cozy setup, very friendly roommates.',
    descriptionAr: 'غرفة مشتركة بالقرب من جامعة القاهرة. مكيفة ومريحة، وشركاء سكن ودودون للغاية.',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Dokki%2C+Cairo'
  },
  {
    title: 'Single Room in Villa', titleAr: 'غرفة مفردة في فيلا',
    location: 'Maadi, Cairo', locationAr: 'المعادي، القاهرة',
    price: 'EGP 2,500', priceAr: '٢,٥٠٠ ج.م',
    beds: 1, baths: 1, type: 'Room',
    img: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=600&q=80',
    city: 'Cairo',
    ownerName: 'Khalid Nabil',
    ownerAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
    descriptionEn: 'Private master room in a quiet villa in Maadi. Access to garden, quiet study spaces, and shared living room.',
    descriptionAr: 'غرفة ماستر خاصة في فيلا هادئة بالمعادي. تشمل إمكانية استخدام الحديقة، مساحات هادئة للمذاكرة، وصالة معيشة مشتركة.',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Maadi%2C+Cairo'
  },
  // Alexandria
  {
    title: 'Sea View Apartment', titleAr: 'شقة تطل على البحر',
    location: 'San Stefano, Alexandria', locationAr: 'سان ستيفانو، الإسكندرية',
    price: 'EGP 7,000', priceAr: '٧,٠٠٠ ج.م',
    beds: 3, baths: 2, type: 'Apartment',
    img: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&q=80',
    city: 'Alexandria',
    ownerName: 'Ahmed Hassan',
    ownerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    descriptionEn: 'Splendid luxury sea view flat with a fully equipped kitchen and spacious rooms.',
    descriptionAr: 'شقة فاخرة تطل مباشرة على البحر مع مطبخ مجهز بالكامل وغرف نوم واسعة.',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=San+Stefano%2C+Alexandria'
  },
  {
    title: 'Student Shared Room', titleAr: 'غرفة طلاب مشتركة',
    location: 'Azarita, Alexandria', locationAr: 'الأزاريطة، الإسكندرية',
    price: 'EGP 1,000', priceAr: '١,٠٠٠ ج.م',
    beds: 2, baths: 1, type: 'Shared',
    img: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=600&q=80',
    city: 'Alexandria',
    ownerName: 'Sara Mohamed',
    ownerAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    descriptionEn: 'Shared room near Alexandria University campus. Quiet, high-speed WiFi, study tables available.',
    descriptionAr: 'غرفة مشتركة بالقرب من حرم جامعة الإسكندرية. بيئة هادئة، إنترنت سريع، ومكاتب للمذاكرة متوفرة.',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Azarita%2C+Alexandria'
  },
  // Mansoura
  {
    title: 'Cozy Apartment', titleAr: 'شقة مريحة',
    location: 'Gomhouriya St, Mansoura', locationAr: 'شارع الجمهورية، المنصورة',
    price: 'EGP 4,000', priceAr: '٤,٠٠٠ ج.م',
    beds: 2, baths: 1, type: 'Apartment',
    img: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&q=80',
    city: 'El mansoura',
    ownerName: 'Ahmed Hassan',
    ownerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    descriptionEn: 'Fully furnished, air-conditioned cozy flat on Gomhouriya street close to university.',
    descriptionAr: 'شقة مريحة مفروشة بالكامل ومكيفة في شارع الجمهورية بالقرب من بوابة الجامعة.',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Gomhouriya+St%2C+Mansoura'
  },
  {
    title: 'Student Room', titleAr: 'غرفة طلاب',
    location: 'Hay El Gamaa, Mansoura', locationAr: 'حي الجامعة، المنصورة',
    price: 'EGP 900', priceAr: '٩٠٠ ج.م',
    beds: 1, baths: 1, type: 'Room',
    img: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=600&q=80',
    city: 'El mansoura',
    ownerName: 'Sara Mohamed',
    ownerAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    descriptionEn: 'Quiet student single room in Hay El Gamaa, fully furnished with private study desk.',
    descriptionAr: 'غرفة طلاب مفردة هادئة في حي الجامعة، مفروشة بالكامل مع مكتب دراسة خاص.',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Hay+El+Gamaa%2C+Mansoura'
  }
];

export default function App() {
  const [history, setHistory] = useState<Screen[]>(['Splash']);
  const [user, setUser] = useState<UserData | null>(() => {
    try {
      const saved = localStorage.getItem('user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [language, setLanguage] = useState<'english' | 'arabic'>(() => {
    try {
      const saved = localStorage.getItem('language');
      return (saved === 'arabic' || saved === 'english') ? saved : 'english';
    } catch {
      return 'english';
    }
  });
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('darkMode');
      if (saved !== null) return saved === 'true';
    } catch {}
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [selectedChat, setSelectedChat] = useState<ChatContact | null>(null);
  const [selectedFacility, setSelectedFacility] = useState<Facility | null>(null);
  const [selectedHousing, setSelectedHousing] = useState<HousingListing | null>(null);

  // Dynamic Housing listings list state with LocalStorage syncing
  const [housingListings, setHousingListings] = useState<HousingListing[]>(() => {
    try {
      const saved = localStorage.getItem('housingListings');
      return saved ? JSON.parse(saved) : DEFAULT_LISTINGS;
    } catch {
      return DEFAULT_LISTINGS;
    }
  });

  // Dynamic Saved listings state with LocalStorage syncing
  const [savedListings, setSavedListings] = useState<HousingListing[]>(() => {
    try {
      const saved = localStorage.getItem('savedListings');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('darkMode', String(darkMode));
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('housingListings', JSON.stringify(housingListings));
  }, [housingListings]);

  useEffect(() => {
    localStorage.setItem('savedListings', JSON.stringify(savedListings));
  }, [savedListings]);

  const handleSetUser = (u: UserData | null) => {
    setUser(u);
    if (u) {
      localStorage.setItem('user', JSON.stringify(u));
    } else {
      localStorage.removeItem('user');
    }
  };

  const currentScreen = history[history.length - 1];
  const navigate = (screen: Screen) => setHistory(prev => [...prev, screen]);
  const goBack = () => setHistory(prev => (prev.length > 1 ? prev.slice(0, -1) : prev));
  const replace = (screen: Screen) => setHistory([screen]);
  const toggleDarkMode = () => setDarkMode(prev => !prev);

  // Action methods to add and reset custom housing items
  const addHousingListing = (newListing: HousingListing) => {
    setHousingListings(prev => [newListing, ...prev]);
  };

  const resetHousingListings = () => {
    setHousingListings(DEFAULT_LISTINGS);
  };

  const toggleSaveListing = (listing: HousingListing) => {
    setSavedListings(prev => {
      const exists = prev.some(item => item.title === listing.title && item.location === listing.location);
      if (exists) {
        return prev.filter(item => !(item.title === listing.title && item.location === listing.location));
      } else {
        return [listing, ...prev];
      }
    });
  };

  return (
    <AppContext.Provider value={{ navigate, goBack, replace, user, setUser: handleSetUser, history, language, setLanguage, selectedPlace, setSelectedPlace, selectedChat, setSelectedChat, selectedFacility, setSelectedFacility, selectedHousing, setSelectedHousing, darkMode, toggleDarkMode, housingListings, addHousingListing, resetHousingListings, savedListings, toggleSaveListing }}>
      <div className="flex justify-center items-center flex-col h-screen bg-[#E5E7EB] sm:p-6 w-full" dir={language === 'arabic' ? 'rtl' : 'ltr'}>
        <div className={`w-full h-full max-w-[400px] relative overflow-hidden sm:h-[844px] sm:max-h-full sm:rounded-[40px] shadow-2xl ring-4 ring-gray-900 sm:ring-[12px] transition-colors duration-300 ${darkMode ? 'dark bg-gray-950 text-gray-100' : 'bg-background text-gray-900'}`}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentScreen}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2, ease: 'easeInOut' }}
              className="absolute inset-0 w-full h-full"
            >
              {currentScreen === 'Splash' && <Splash />}
              {currentScreen === 'Onboarding' && <Onboarding />}
              {currentScreen === 'Welcome' && <Welcome />}
              {currentScreen === 'SignIn' && <SignIn />}
              {currentScreen === 'SignUp' && <SignUp />}
              {currentScreen === 'ForgotPassword' && <ForgotPassword />}
              {currentScreen === 'Verification' && <Verification />}
              {currentScreen === 'ResetPassword' && <ResetPassword />}
              {currentScreen === 'ChooseCity' && <ChooseCity />}
              {currentScreen === 'Success' && <Success />}
              {currentScreen === 'Home' && <Home />}
              {currentScreen === 'Profile' && <Profile />}
              {currentScreen === 'Housing' && <Housing />}
              {currentScreen === 'PublicFacilities' && <PublicFacilities />}
              {currentScreen === 'FacilityDetails' && <FacilityDetails />}
              {currentScreen === 'PersonalData' && <PersonalData />}
              {currentScreen === 'SavedHousing' && <SavedHousing />}
              {currentScreen === 'EditProfile' && <EditProfile />}
              {currentScreen === 'PlaceDetails' && <PlaceDetails />}
              {currentScreen === 'ChatList' && <ChatList />}
              {currentScreen === 'ChatWindow' && <ChatWindow />}
              {currentScreen === 'HousingDetails' && <HousingDetails />}
              {currentScreen === 'AddListing' && <AddListing />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </AppContext.Provider>
  );
}