import React, { useContext, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AppContext, Facility, HousingListing } from '../types';
import { AppButton, BackButton } from '../components/ui';
import { Search, MessageSquare, User, Home as HomeIcon, MapPin, Phone, Star, ChevronRight, ChevronLeft, Sun, Moon } from 'lucide-react';
import { tantaImg, mansouraImg, alexandriaImg, cairoImg } from '../cityImages';
import { logoImg } from '../logoImage';

export function ChooseCity() {
  const { navigate, user, setUser, goBack, history, language } = useContext(AppContext);
  const [selected, setSelected] = useState<number | null>(null);

  const t = (en: string, ar: string) => language === 'arabic' ? ar : en;

  const cities = [
    { title: 'Tanta',       displayEn: 'Tanta',       displayAr: 'طنطا',      img: tantaImg },
    { title: 'El mansoura', displayEn: 'El Mansoura', displayAr: 'المنصورة',  img: mansouraImg },
    { title: 'Cairo',       displayEn: 'Cairo',        displayAr: 'القاهرة',   img: cairoImg },
    { title: 'Alexandria',  displayEn: 'Alexandria',   displayAr: 'الإسكندرية', img: alexandriaImg },
  ];

  const isEditing = history.length > 1 && history[history.length - 2] === 'Profile';

  const handleNext = () => {
    if (selected !== null && user) {
      setUser({ ...user, city: cities[selected].title });
    } else if (selected !== null && !user) {
      setUser({ name: 'User', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80', city: cities[selected].title });
    }
    if (isEditing) goBack();
    else navigate('Success');
  };

  return (
    <div className="absolute inset-0 bg-background dark:bg-gray-950 flex flex-col pt-12 px-6 pb-8 h-full overflow-y-auto">
      <div className="flex items-center justify-between mb-8">
        <div className={`flex items-center ${language === 'arabic' ? '-mr-2' : '-ml-2'} cursor-pointer hover:opacity-80`} onClick={goBack}>
          <BackButton />
          <span className={`font-semibold text-gray-800 dark:text-gray-200 text-sm ${language === 'arabic' ? '-ml-2' : '-mr-2'}`}>{t('Back', 'رجوع')}</span>
        </div>
        {!isEditing && <span className={`font-semibold text-gray-800 dark:text-gray-200 ${language === 'arabic' ? 'ml-2' : 'mr-2'}`}>{t('Sign up', 'إنشاء حساب')}</span>}
      </div>

      <h1 className="text-[26px] font-bold text-gray-900 dark:text-white mb-2">{t('Choose your city', 'اختر مدينتك')}</h1>
      <p className="text-gray-500 dark:text-gray-400 text-sm mb-8">{t("Here's information about the new City", 'إليك بعض المعلومات عن المدينة الجديدة')}</p>

      <div className="grid grid-cols-2 gap-4 flex-1 content-start">
        {cities.map((city, idx) => (
          <div
            key={idx}
            className="group cursor-pointer"
            onClick={() => setSelected(idx)}
          >
            <div className={`w-full aspect-[4/3] rounded-[24px] overflow-hidden relative transition-all duration-200 ${selected === idx ? 'ring-4 ring-primary dark:ring-accent shadow-xl scale-[0.97]' : 'shadow-md dark:shadow-gray-900'}`}>
              <img src={city.img} alt={language === 'arabic' ? city.displayAr : city.displayEn} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              {/* City name overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <p className="text-white font-bold text-base drop-shadow-lg">
                  {language === 'arabic' ? city.displayAr : city.displayEn}
                </p>
              </div>
              {selected === idx && (
                <div className="absolute top-2.5 right-2.5 w-7 h-7 bg-primary dark:bg-accent rounded-full flex items-center justify-center shadow-lg">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 13l4 4L19 7"/></svg>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="pt-6 mt-auto bg-background dark:bg-gray-950">
        <AppButton onPress={handleNext} className="shadow-lg">{t('Next', 'التالي')}</AppButton>
      </div>
    </div>
  );
}

export function Success() {
  const { replace, language, darkMode } = useContext(AppContext);
  const t = (en: string, ar: string) => language === 'arabic' ? ar : en;
  
  return (
    <div className="absolute inset-0 bg-white dark:bg-gray-950 flex flex-col items-center justify-center p-6 h-full">
      <div className="absolute text-2xl top-20 left-10 text-blue-500 rotate-12">🎉</div>
      <div className="absolute text-2xl top-40 right-10 text-yellow-400 -rotate-12">🎊</div>
      <div className="absolute text-xl bottom-40 left-16 text-purple-400 rotate-45">✨</div>
      <div className="absolute text-3xl bottom-32 right-12 text-green-400 -rotate-12">🍃</div>

      <motion.div 
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", bounce: 0.5 }}
        className="w-48 h-48 relative flex items-center justify-center mb-10"
      >
        <div className="absolute w-full h-full rounded-full border-[1px] border-accent/30 scale-100"></div>
        <div className="absolute w-[80%] h-[80%] border-[2px] border-accent/40 rounded-full scale-100"></div>
        <div className="absolute w-[60%] h-[60%] border-[3px] border-accent/50 rounded-full scale-100"></div>
        <div className="w-[40%] h-[40%] bg-primary dark:bg-accent rounded-full flex items-center justify-center shadow-xl z-10">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 13L9 17L19 7" stroke={darkMode ? "#213144" : "white"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </motion.div>
      
      <motion.h1 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-3xl font-bold text-gray-900 dark:text-white mb-3"
      >
        {t('Congratulations', 'تهانينا')}
      </motion.h1>
      <motion.p 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-gray-700 dark:text-gray-300 text-lg mb-16"
      >
        {t('your account is now active', 'حسابك الآن مفعل')}
      </motion.p>
      
      <div className="w-full mt-auto pb-4">
        <AppButton onPress={() => replace('Home')}>{t('Home page', 'الصفحة الرئيسية')}</AppButton>
      </div>
    </div>
  );
}

export function Home({ isProfileTab = false }: { isProfileTab?: boolean }) {
  const { user, replace, navigate, language, setSelectedPlace, housingListings, setSelectedHousing, setSelectedFacility } = useContext(AppContext);
  const userName = user?.name || '';
  const userAvatar = user?.avatar || '';
  const userCity = user?.city || 'Tanta';
  const searchRef = useRef<HTMLInputElement>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showResults, setShowResults] = useState(false);

  const t = (en: string, ar: string) => language === 'arabic' ? ar : en;

  if (isProfileTab) {
    return <Profile />;
  }

  // Greeting based on time
  const hour = new Date().getHours();
  const greeting = hour < 12
    ? t('Good morning', 'صباح الخير')
    : hour < 17
    ? t('Good afternoon', 'مساء النور')
    : t('Good evening', 'مساء الخير');

  // Search filter datasets
  const currentListings = housingListings.filter(p => p.city?.toLowerCase() === userCity.toLowerCase());
  const cityFacilities = ALL_FACILITIES[userCity] || ALL_FACILITIES['Tanta'];

  const filteredListings = searchQuery.trim() === '' ? [] : currentListings.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.titleAr.includes(searchQuery) ||
    p.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.locationAr.includes(searchQuery)
  );

  const filteredFacilities = searchQuery.trim() === '' ? [] : cityFacilities.filter(f => 
    f.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) || 
    f.nameAr.includes(searchQuery) ||
    f.addressEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.addressAr.includes(searchQuery)
  );

  const totalResults = filteredListings.length + filteredFacilities.length;

  const touristData: Record<string, any[]> = {
    'Tanta': [
      {
        titleEn: 'Al-Sayyid Al-Badawi Mosque', titleAr: 'مسجد السيد البدوي',
        title: t('Al-Sayyid Al-Badawi Mosque', 'مسجد السيد البدوي'),
        stars: 5,
        img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Mosque_of_St._Ahmed_El-Badawi.jpg/960px-Mosque_of_St._Ahmed_El-Badawi.jpg',
        descriptionEn: 'The most famous mosque in Tanta, dedicated to the Sufi saint Ahmad al-Badawi. It is a major pilgrimage site and a beautiful example of Islamic architecture.',
        descriptionAr: 'أشهر مسجد في طنطا، مخصص للولي الصوفي أحمد البدوي. يعتبر مزاراً مهماً ومثالاً رائعاً للعمارة الإسلامية.',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Al+Sayyid+Al+Badawi+Mosque+Tanta'
      },
      {
        titleEn: 'Tanta Archaeological Museum', titleAr: 'متحف طنطا الأثري',
        title: t('Tanta Archaeological Museum', 'متحف طنطا الأثري'),
        stars: 4,
        img: 'https://gate.ahram.org.eg/Media/News/2019/9/8/19_2019-637035716770155568-15.jpg',
        descriptionEn: 'A museum exhibiting artifacts from various periods including Pharaonic, Greco-Roman, Coptic, and Islamic eras.',
        descriptionAr: 'متحف يعرض قطعاً أثرية من عصور مختلفة، بما في ذلك العصور الفرعونية واليونانية الرومانية والقبطية والإسلامية.',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Tanta+Museum'
      },
      {
        titleEn: 'Tanta Sports Club', titleAr: 'نادي طنطا الرياضي',
        title: t('Tanta Sports Club', 'نادي طنطا الرياضي'),
        stars: 4,
        img: 'https://lh3.googleusercontent.com/gps-cs-s/APNQkAFD_XeRSlAIBkin_2_og0dRmALKGWZzTv94ZI151y5X9B0whtCocR_pGnpzstSMO4cN3M-J8wfV6CD1QvQ5EtEm-eOv4Lk3tRdb2rwEbV3LuE6m_KGrZvHz9Nun0a5zA2OOiRuXXg=s1360-w1360-h1020-rw',
        descriptionEn: 'The main sporting and social hub of Tanta, offering a wide range of sports facilities and leisure activities.',
        descriptionAr: 'المركز الرياضي والاجتماعي الرئيسي في طنطا، يقدم مرافق رياضية متنوعة وأنشطة ترفيهية.',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Tanta+Sports+Club'
      },
      {
        titleEn: 'Al-alandls Park', titleAr: 'حديقة حيوان الاندلس ',
        title: t('Al-alandls Park', 'حديقة حيوان الاندلس'),
        stars: 3,
        img: 'https://i1-e.pinimg.com/736x/a2/a9/3e/a2a93e7a286443d5105bc6ffe969ad72.jpg',
        descriptionEn: 'A popular public park in the heart of Tanta, great for family picnics and evening walks.',
        descriptionAr: 'حديقة عامة شهيرة في قلب طنطا، رائعة للنزهات العائلية والمشي المسائي.',
        mapUrl: 'https://maps.app.goo.gl/ppT7mDtKs13qsEry7'
      },
    ],
    'Cairo': [
      {
        titleEn: 'Downtown Cairo', titleAr: 'وسط البلد',
        title: t('Downtown Cairo', 'وسط البلد'),
        stars: 5,
        img: 'https://i1-e.pinimg.com/1200x/62/49/fc/6249fc7eb25acf9a73fb2798dce69ecc.jpg',
        descriptionEn: 'The vibrant heart of Cairo with historic architecture, bustling streets, cafes and iconic landmarks.',
        descriptionAr: 'قلب القاهرة النابض، يمتلئ بالمباني التاريخية والشوارع الحيوية والمقاهي.',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Downtown+Cairo'
      },
      {
        titleEn: 'Cairo Tower', titleAr: 'برج القاهرة',
        title: t('Cairo Tower', 'برج القاهرة'),
        stars: 5,
        img: 'https://i1-e.pinimg.com/736x/83/8e/40/838e40fd70942366b2107d827a5f180f.jpg',
        descriptionEn: 'A free-standing concrete tower offering incredible panoramic views of Cairo from its observation deck.',
        descriptionAr: 'برج خرساني يوفر إطلالات بانورامية مذهلة على القاهرة من منصة المراقبة.',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Cairo+Tower'
      },
      {
        titleEn: 'Egyptian Museum', titleAr: 'المتحف المصري',
        title: t('Egyptian Museum', 'المتحف المصري'),
        stars: 5,
        img: 'https://i.pinimg.com/736x/8c/03/d9/8c03d9e7bc2ae87ea4c2685c0dee4b5d.jpg',
        descriptionEn: 'Home to the world\'s largest collection of ancient Egyptian antiquities including Tutankhamun\'s treasures.',
        descriptionAr: 'يضم أكبر مجموعة في العالم من الآثار المصرية القديمة بما في ذلك كنوز توتنخآمون.',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Egyptian+Museum+Cairo'
      },
      {
        titleEn: 'Al-Azhar Park', titleAr: 'حديقة الأزهر',
        title: t('Al-Azhar Park', 'حديقة الأزهر'),
        stars: 5,
        img: 'https://i1-e.pinimg.com/736x/34/b7/bd/34b7bdd8769b0e5c6cc7dc33d7593f7d.jpg',
        descriptionEn: 'A beautiful green oasis in Islamic Cairo with stunning views of the historic cityscape and minarets.',
        descriptionAr: 'واحة خضراء جميلة في القاهرة الإسلامية مع إطلالات رائعة على المشهد التاريخي والمآذن.',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Al+Azhar+Park+Cairo'
      },
    ],
    'Alexandria': [
      {
        titleEn: 'Citadel of Qaitbay', titleAr: 'قلعة قايتباي',
        title: t('Citadel of Qaitbay', 'قلعة قايتباي'),
        stars: 5,
        img: 'https://i1-e.pinimg.com/1200x/7d/37/17/7d37179f3571a1b4f288105467a8d7fe.jpg',
        descriptionEn: 'A 15th-century fortress on the Mediterranean coast, built on the ruins of the ancient Lighthouse of Alexandria.',
        descriptionAr: 'قلعة من القرن الخامس عشر على ساحل البحر المتوسط، بُنيت على أنقاض منارة الإسكندرية.',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Citadel+of+Qaitbay'
      },
      {
        titleEn: 'Bibliotheca Alexandrina', titleAr: 'مكتبة الإسكندرية',
        title: t('Bibliotheca Alexandrina', 'مكتبة الإسكندرية'),
        stars: 5,
        img: 'https://i1-e.pinimg.com/1200x/be/f8/c5/bef8c5d9cd2166d0c946948a3efdb573.jpg',
        descriptionEn: 'A modern marvel built to revive the ancient Library of Alexandria, now a major cultural center.',
        descriptionAr: 'تحفة معمارية حديثة بُنيت لإحياء ذكرى مكتبة الإسكندرية القديمة، وهي الآن مركز ثقافي كبير.',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Bibliotheca+Alexandrina'
      },
      {
        titleEn: 'Stanley Bridge', titleAr: 'كوبري ستانلي',
        title: t('Stanley Bridge', 'كوبري ستانلي'),
        stars: 4,
        img: 'https://i1-e.pinimg.com/736x/d2/74/de/d274de3913f631e3de67757735c987a3.jpg',
        descriptionEn: 'An iconic landmark bridge on the Alexandria seafront, beautiful at sunset with Mediterranean views.',
        descriptionAr: 'جسر شهير على الواجهة البحرية للإسكندرية، جميل عند الغروب مع إطلالات على البحر المتوسط.',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Stanley+Bridge+Alexandria'
      },
      {
        titleEn: 'Montazah Palace Gardens', titleAr: 'حدائق قصر المنتزه',
        title: t('Montazah Palace Gardens', 'حدائق قصر المنتزه'),
        stars: 5,
        img: 'https://i1-e.pinimg.com/736x/e1/96/d4/e196d4142fd788cb4a05fce41fdd0643.jpg',
        descriptionEn: 'Royal gardens and a beautiful palace overlooking the Mediterranean, a perfect escape for the whole family.',
        descriptionAr: 'حدائق ملكية وقصر جميل يطل على البحر المتوسط، مكان مثالي للترفيه عن النفس.',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Montazah+Palace+Alexandria'
      },
    ],
    'El mansoura': [
      {
        titleEn: 'Nile Corniche', titleAr: 'كورنيش النيل',
        title: t('Nile Corniche', 'كورنيش النيل'),
        stars: 5,
        img: 'https://i1-e.pinimg.com/1200x/2b/5f/c4/2b5fc4b2cff217d3795634b10f5058ec.jpg',
        descriptionEn: 'A beautiful promenade along the Nile in Mansoura with fantastic views, fresh air and riverside cafes.',
        descriptionAr: 'ممشى جميل على طول نهر النيل في المنصورة مع إطلالات رائعة وهواء نقي ومقاهي على الضفة.',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Nile+Corniche+Mansoura'
      },
      {
        titleEn: 'Mansoura University Campus', titleAr: 'حرم جامعة المنصورة',
        title: t('Mansoura University Campus', 'حرم جامعة المنصورة'),
        stars: 4,
        img: 'https://i1-e.pinimg.com/1200x/bc/02/cf/bc02cf6ec1bbe2debab39443351de781.jpg',
        descriptionEn: 'One of Egypt\'s largest and most prestigious universities, with a beautiful campus along the Nile.',
        descriptionAr: 'إحدى أكبر وأعرق الجامعات في مصر، بحرم جامعي جميل على ضفاف النيل.',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Mansoura+University'
      },
      {
        titleEn: 'jazirat alward Club', titleAr: 'نادى جزيرة الورد',
        title: t('jazirat alward Club', 'نادى جزيرة الورد'),
        stars: 4,
        img: 'https://lh3.googleusercontent.com/gps-cs-s/APNQkAHZnHcQ2ca4QrEe3bAWY-TDjlB2DUGv66nTw0NvVXHv20yTGwoFelNYMaPe594wLzKYJHxF7XG8rifBWiCgfbI3mil6DJdx83K7Q0PB2Od5MZh4mR_IfNXQKdJHD3vETqokvV8=s1360-w1360-h1020-rw',
        descriptionEn: 'The main football stadium of Mansoura, hosting exciting local matches and sporting events.',
        descriptionAr: 'الملعب الرئيسي لكرة القدم في المنصورة، يستضيف مباريات محلية مثيرة وفعاليات رياضية.',
        mapUrl: 'https://maps.app.goo.gl/qswEbpF5RpqFSXy56'
      },
      {
        titleEn: 'Shagaret El Dorr Park', titleAr: 'حديقة شجرة الدر',
        title: t('Shagaret El Dorr Park', 'حديقة شجرة الدر'),
        stars: 4,
        img: 'https://lh3.googleusercontent.com/gps-cs-s/APNQkAFU5WbxlD512E9O84s7fjIdM3pSktSNuwy0G93qx4VPcOFqlUKCr0OYtd8gW09yZvGW68CaLol_e2ML39a6YlY076-r9-3440WtqKlYcnNMmAX8YCrh7dnP6q3hAbMu0ev1oewg=w408-h306-k-no',
        descriptionEn: 'A large riverside park perfect for family outings, picnics and relaxing walks along the Nile.',
        descriptionAr: 'حديقة واسعة على الضفة مثالية للنزهات العائلية والمشي المريح على طول النيل.',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Shagaret+El+Dorr+Park+Mansoura'
      },
    ],
  };

  const translatedCities: Record<string, string> = {
    'Tanta': 'طنطا', 'Cairo': 'القاهرة',
    'Alexandria': 'الإسكندرية', 'El mansoura': 'المنصورة'
  };

  const currentActivities = touristData[userCity] || touristData['Tanta'];
  const displayCity = language === 'arabic' ? (translatedCities[userCity] || userCity) : userCity;

  return (
    <div className="absolute inset-0 bg-background dark:bg-gray-950 flex flex-col">
      {/* Top Section */}
      <div className="px-6 pt-12 pb-5 bg-background dark:bg-gray-950 sticky top-0 z-20 transition-colors">
        <div className="flex items-center gap-4 mb-5">
          <div className="w-14 h-14 rounded-[20px] overflow-hidden shadow-sm border-2 border-white dark:border-gray-800">
            {userAvatar ? (
              <img src={userAvatar} alt="Avatar" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-primary dark:bg-accent flex items-center justify-center text-white dark:text-primary text-xl font-bold">
                {userName ? userName[0].toUpperCase() : '?'}
              </div>
            )}
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{greeting} 👋</p>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white leading-tight">
              {userName || t('Welcome!', 'أهلاً!')}
            </h2>
          </div>
        </div>

        <div className="relative z-30">
          <div className={`absolute ${language === 'arabic' ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-gray-400`}>
            <Search size={20} />
          </div>
          <input
            ref={searchRef}
            type="text"
            value={searchQuery}
            onChange={e => {
              setSearchQuery(e.target.value);
              setShowResults(true);
            }}
            onFocus={() => setShowResults(true)}
            placeholder={t("Search for housing or facilities...", "ابحث عن سكن أو مرافق...")}
            className={`w-full rounded-full border border-gray-200 dark:border-gray-850 bg-white dark:bg-gray-900 py-[14px] text-[15px] text-gray-900 dark:text-white shadow-sm outline-none focus:border-primary dark:focus:border-accent transition-colors ${language === 'arabic' ? 'pr-12 pl-32' : 'pl-12 pr-32'}`}
          />
          <div className={`absolute ${language === 'arabic' ? 'left-2' : 'right-2'} top-1/2 -translate-y-1/2 bg-primary/10 dark:bg-accent/15 rounded-full py-1.5 px-3 flex items-center gap-1 shrink-0`}>
            <MapPin size={14} className="text-primary dark:text-accent" />
            <span className="text-sm font-semibold text-primary dark:text-accent">{displayCity}</span>
          </div>

          {/* Autocomplete Search Results dropdown overlay */}
          <AnimatePresence>
            {showResults && searchQuery.trim() !== '' && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowResults(false)} />
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute left-0 right-0 mt-3 bg-white/90 dark:bg-gray-900/95 backdrop-blur-md rounded-3xl shadow-xl max-h-[380px] overflow-y-auto border border-gray-100 dark:border-gray-800 z-20 py-2.5 flex flex-col transition-all divide-y divide-gray-100/50 dark:divide-gray-800/50"
                >
                  <div className="px-5 py-2 flex justify-between items-center text-xs font-bold text-gray-400 dark:text-gray-500 bg-gray-50/50 dark:bg-gray-950/20">
                    <span>{t(`Found ${totalResults} results`, `وجدت ${totalResults} نتائج`)}</span>
                    <button onClick={() => setSearchQuery('')} className="text-red-500 hover:opacity-85">{t('Clear', 'مسح')}</button>
                  </div>

                  {/* Listings matches */}
                  {filteredListings.length > 0 && (
                    <div className="p-2.5">
                      <p className="text-[11px] font-bold text-primary dark:text-accent px-2.5 mb-1.5">{t('Housing Listings', 'عروض السكن')}</p>
                      <div className="flex flex-col gap-1">
                        {filteredListings.map(lst => (
                          <div
                            key={lst.title}
                            onClick={() => {
                              setSelectedHousing(lst);
                              setShowResults(false);
                              navigate('HousingDetails');
                            }}
                            className="flex items-center gap-3 p-2 hover:bg-primary/5 dark:hover:bg-accent/10 rounded-2xl cursor-pointer transition-colors active:scale-[0.98]"
                          >
                            <img src={lst.img} alt="" className="w-11 h-11 object-cover rounded-xl shrink-0" />
                            <div className="flex-1 min-w-0">
                              <p className="font-bold text-xs text-gray-900 dark:text-white truncate">{language === 'arabic' ? lst.titleAr : lst.title}</p>
                              <p className="text-[10px] text-gray-500 dark:text-gray-400 truncate">{language === 'arabic' ? lst.locationAr : lst.location}</p>
                            </div>
                            <span className="text-[11px] font-bold text-primary dark:text-accent bg-primary/5 dark:bg-accent/20 px-2 py-1 rounded-full shrink-0">{language === 'arabic' ? lst.priceAr : lst.price}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Facilities matches */}
                  {filteredFacilities.length > 0 && (
                    <div className="p-2.5">
                      <p className="text-[11px] font-bold text-green-600 dark:text-green-400 px-2.5 mb-1.5">{t('Public Facilities', 'المرافق والخدمات')}</p>
                      <div className="flex flex-col gap-1">
                        {filteredFacilities.map(fac => (
                          <div
                            key={fac.nameEn}
                            onClick={() => {
                              setSelectedFacility(fac);
                              setShowResults(false);
                              navigate('FacilityDetails');
                            }}
                            className="flex items-center gap-3 p-2 hover:bg-green-500/5 dark:hover:bg-green-500/10 rounded-2xl cursor-pointer transition-colors active:scale-[0.98]"
                          >
                            <img src={fac.img} alt="" className="w-11 h-11 object-cover rounded-xl shrink-0" />
                            <div className="flex-1 min-w-0">
                              <p className="font-bold text-xs text-gray-900 dark:text-white truncate">{language === 'arabic' ? fac.nameAr : fac.nameEn}</p>
                              <p className="text-[10px] text-gray-500 dark:text-gray-400 truncate">{language === 'arabic' ? fac.addressAr : fac.addressEn}</p>
                            </div>
                            <span className="text-[9px] font-bold bg-green-50 dark:bg-green-950/40 text-green-600 dark:text-green-400 px-2 py-1 rounded-full shrink-0">
                              {t(fac.category, fac.category === 'Hospitals' ? 'مستشفى' : fac.category === 'Clubs' ? 'نادي' : 'مواصلات')}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {totalResults === 0 && (
                    <div className="px-6 py-8 text-center text-gray-400 dark:text-gray-500 text-xs">
                      🔍 {t('No matches found for your search', 'لا توجد نتائج مطابقة لبحثك')}
                    </div>
                  )}
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-28 flex flex-col gap-8">

        {/* Chips */}
        <div>
          <h3 className="text-lg font-bold text-primary dark:text-accent mb-4">{t('Popular searches', 'اقتراحات شائعة')}</h3>
          <div className="flex flex-wrap gap-2">
            {[
              { label: t('Student housing', 'سكن طلاب'), screen: 'Housing' as const },
              { label: t('Hospitals', 'مستشفيات'), screen: 'PublicFacilities' as const },
              { label: t('Sports clubs', 'نوادي رياضية'), screen: 'PublicFacilities' as const },
              { label: t('Transport', 'مواصلات'), screen: 'PublicFacilities' as const },
            ].map(chip => (
              <button
                key={chip.label}
                onClick={() => navigate(chip.screen)}
                className="px-4 py-2.5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-full text-[13px] font-semibold text-gray-800 dark:text-gray-200 shadow-sm active:scale-95 transition-transform"
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-lg font-bold text-primary dark:text-accent mb-4">{t('Categories', 'التصنيفات')}</h3>
          <div className="flex gap-4">
            <motion.div
              whileTap={{ scale: 0.95 }}
              whileHover={{ y: -2 }}
              className="flex-1 bg-primary dark:bg-accent rounded-2xl p-4 flex items-center justify-between shadow-md cursor-pointer"
              onClick={() => navigate('Housing')}
            >
              <span className="font-bold text-white dark:text-primary">{t('Housing', 'السكن')}</span>
              <motion.div
                animate={{ rotate: [0, 8, -8, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 3 }}
                className="w-10 h-10 bg-white/20 dark:bg-primary/20 rounded-xl flex items-center justify-center text-white dark:text-accent"
              >
                <HomeIcon size={20} />
              </motion.div>
            </motion.div>
            <motion.div
              whileTap={{ scale: 0.95 }}
              whileHover={{ y: -2 }}
              className="flex-1 bg-white dark:bg-gray-900 rounded-2xl p-4 flex items-center justify-between shadow-sm dark:shadow-md cursor-pointer hover:shadow-md transition-shadow border border-gray-100 dark:border-gray-800"
              onClick={() => navigate('PublicFacilities')}
            >
              <span className="font-bold text-gray-800 dark:text-white">{t('Facilities', 'المرافق')}</span>
              <motion.div
                animate={{ scale: [1, 1.12, 1] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}
                className="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center text-gray-600 dark:text-gray-300"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10v12h16V10M2 10l10-8 10 8M10 22v-6h4v6"/></svg>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Activities */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-primary dark:text-accent">{t('Explore', 'استكشف')} {displayCity}</h3>
            <span className="text-xs text-accent font-semibold">{currentActivities.length} {t('places', 'أماكن')}</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {currentActivities.map((item, idx) => (
              <motion.div
                key={item.titleEn}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08, duration: 0.35 }}
                whileTap={{ scale: 0.96 }}
                className="bg-white dark:bg-gray-900 rounded-[20px] overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.06)] dark:shadow-gray-950/20 border border-transparent dark:border-gray-800 cursor-pointer"
                onClick={() => { setSelectedPlace(item); navigate('PlaceDetails'); }}
              >
                <div className="w-full h-[110px] overflow-hidden relative">
                  <img src={item.img} alt={item.titleEn} className="w-full h-full object-cover" />
                  {/* Stars overlay */}
                  <div className="absolute bottom-2 left-2 bg-black/50 backdrop-blur-sm rounded-full px-2 py-0.5 flex items-center gap-1">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="#FBBF24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                    <span className="text-white text-[10px] font-bold">{item.stars}.0</span>
                  </div>
                </div>
                <div className="p-3">
                  <h4 className="font-bold text-[12px] text-gray-900 dark:text-white leading-tight line-clamp-2">
                    {language === 'arabic' ? item.titleAr : item.titleEn}
                  </h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>

      <BottomNav active="home" onSearchFocus={() => { searchRef.current?.focus(); searchRef.current?.scrollIntoView({ behavior: 'smooth' }); }} />
    </div>
  );
}

export function Profile() {
  const { user, replace, setUser, navigate, language, setLanguage, darkMode, toggleDarkMode } = useContext(AppContext);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const userName = user?.name || '';
  const userAvatar = user?.avatar || '';
  const userCity = user?.city || 'Tanta';

  const t = (en: string, ar: string) => language === 'arabic' ? ar : en;
  const ArrowIcon = language === 'arabic' ? ChevronLeft : ChevronRight;

  return (
    <div className="absolute inset-0 bg-background dark:bg-gray-950 flex flex-col transition-colors">
      <div className="px-6 pt-12 pb-6 flex items-center justify-between bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 shadow-sm transition-colors">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('Profile', 'حسابي')}</h1>
        <div className="flex items-center gap-2">
          {/* Dark Mode toggle */}
          <button 
            onClick={toggleDarkMode}
            className="flex items-center justify-center bg-white dark:bg-gray-800 p-2.5 rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-gray-100 dark:border-gray-700 text-primary dark:text-accent active:scale-95 transition-all cursor-pointer"
          >
            {darkMode ? <Sun size={16} className="text-yellow-500" /> : <Moon size={16} />}
          </button>
          
          {/* Language toggle */}
          <button 
            onClick={() => setLanguage(language === 'english' ? 'arabic' : 'english')}
            className="flex items-center gap-1.5 bg-white dark:bg-gray-800 px-3 py-2 rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-gray-100 dark:border-gray-700 text-[13px] font-bold text-primary dark:text-accent active:scale-95 transition-all"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
            {language === 'english' ? 'English' : 'عربي'}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-28">
        <div className="flex flex-col items-center mt-6 mb-8">
          <div
            className="w-28 h-28 rounded-[32px] overflow-hidden shadow-lg border-4 border-white dark:border-gray-850 relative group cursor-pointer"
            onClick={() => navigate('EditProfile')}
          >
            {userAvatar ? (
              <img src={userAvatar} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-primary dark:bg-accent flex items-center justify-center text-white dark:text-primary text-4xl font-bold">
                {userName ? userName[0].toUpperCase() : '?'}
              </div>
            )}
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-white font-medium text-sm">{t('Edit', 'تعديل')}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-4 cursor-pointer" onClick={() => navigate('EditProfile')}>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{userName}</h2>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 dark:text-gray-500"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
          </div>
          <p className="text-gray-500 dark:text-gray-400">{userCity}, {t('Egypt', 'مصر')}</p>
        </div>

        <div className="flex flex-col gap-4">
          <div 
            className="bg-white dark:bg-gray-900 rounded-[24px] p-5 shadow-sm border border-gray-100 dark:border-gray-800 flex items-center justify-between cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors active:scale-[0.98]"
            onClick={() => navigate('PersonalData')}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center">
                <User size={24} />
              </div>
              <span className="font-semibold text-gray-800 dark:text-white">{t('Personal Data', 'البيانات الشخصية')}</span>
            </div>
            <ArrowIcon size={20} className="text-gray-400 dark:text-gray-500" />
          </div>

          <div 
            className="bg-white dark:bg-gray-900 rounded-[24px] p-5 shadow-sm border border-gray-100 dark:border-gray-800 flex items-center justify-between cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors active:scale-[0.98]"
            onClick={() => navigate('SavedHousing')}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-50 dark:bg-green-950/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center">
                <HomeIcon size={24} />
              </div>
              <span className="font-semibold text-gray-800 dark:text-white">{t('My Saved Housing', 'سكناتي المحفوظة')}</span>
            </div>
            <ArrowIcon size={20} className="text-gray-400 dark:text-gray-500" />
          </div>

          <div 
            className="bg-white dark:bg-gray-900 rounded-[24px] p-5 shadow-sm border border-gray-100 dark:border-gray-800 flex items-center justify-between cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors active:scale-[0.98]"
            onClick={() => navigate('ChooseCity')}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-50 dark:bg-purple-950/30 text-purple-600 dark:text-purple-400 rounded-full flex items-center justify-center">
                <MapPin size={24} />
              </div>
              <span className="font-semibold text-gray-800 dark:text-white">{t('Change City', 'تغيير المدينة')}</span>
            </div>
            <ArrowIcon size={20} className="text-gray-400 dark:text-gray-500" />
          </div>

          <div className="mt-6 flex justify-center">
            {showLogoutConfirm ? (
              <div className="bg-red-50 dark:bg-red-950/20 w-full p-4 rounded-2xl border border-red-100 dark:border-red-950 flex flex-col items-center animate-in fade-in zoom-in-95 duration-200">
                <p className="text-red-600 dark:text-red-400 font-medium mb-3">{t('Do you want to log out?', 'هل تريد تسجيل الخروج؟')}</p>
                <div className="flex gap-4 w-full">
                  <button className="flex-1 py-2 bg-white dark:bg-gray-800 rounded-xl text-gray-700 dark:text-gray-300 font-semibold shadow-sm border border-gray-100 dark:border-gray-800" onClick={() => setShowLogoutConfirm(false)}>{t('No', 'لا')}</button>
                  <button className="flex-1 py-2 bg-red-500 rounded-xl text-white font-semibold shadow-sm shadow-red-200 dark:shadow-none" onClick={() => { setUser(null); replace('Welcome'); }}>{t('Yes', 'نعم')}</button>
                </div>
              </div>
            ) : (
              <button 
                className="text-red-500 font-bold py-3 px-6 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-full transition-colors"
                onClick={() => setShowLogoutConfirm(true)}
              >
                {t('Log out', 'تسجيل الخروج')}
              </button>
            )}
          </div>

        </div>
      </div>

      <BottomNav active="profile" />
    </div>
  );
}

export function Housing() {
  const { user, language, navigate, setSelectedHousing, housingListings, savedListings, toggleSaveListing } = useContext(AppContext);
  const userCity = user?.city || 'Tanta';
  const [activeFilter, setActiveFilter] = useState('All');
  
  // Advanced Filter Sheet States
  const [showFilters, setShowFilters] = useState(false);
  const [filterPrice, setFilterPrice] = useState<'All' | 'Low' | 'Mid' | 'High' | 'Premium'>('All');
  const [filterBeds, setFilterBeds] = useState<number | 'All'>('All');
  const [filterBaths, setFilterBaths] = useState<number | 'All'>('All');
  const [sortBy, setSortBy] = useState<'default' | 'priceAsc' | 'priceDesc'>('default');

  const t = (en: string, ar: string) => language === 'arabic' ? ar : en;

  const filters = [
    { id: 'All', title: t('All', 'الكل') },
    { id: 'Apartment', title: t('Apartment', 'شقة') },
    { id: 'Room', title: t('Room', 'غرفة مستقلة') },
    { id: 'Shared', title: t('Shared', 'غرفة مشتركة') },
    { id: 'Studio', title: t('Studio', 'استوديو') }
  ];

  const translatedCities: Record<string, string> = {
    'Tanta': 'طنطا', 'Cairo': 'القاهرة',
    'Alexandria': 'الإسكندرية', 'El mansoura': 'المنصورة'
  };

  // Helper to extract numeric price value
  const parsePrice = (priceStr: string) => {
    const clean = priceStr.replace(/[^\d]/g, '');
    return parseInt(clean, 10) || 0;
  };

  // Load from context state instead of static presets
  const properties = housingListings.filter(p => p.city?.toLowerCase() === userCity.toLowerCase());

  // Filter & Sort Pipeline
  let filteredProperties = properties.map((p, i) => ({ ...p, _idx: i }));

  // Type filter
  if (activeFilter !== 'All') {
    filteredProperties = filteredProperties.filter(p => p.type === activeFilter);
  }

  // Price range filter
  if (filterPrice !== 'All') {
    filteredProperties = filteredProperties.filter(p => {
      const priceVal = parsePrice(p.price);
      if (filterPrice === 'Low') return priceVal < 1500;
      if (filterPrice === 'Mid') return priceVal >= 1500 && priceVal <= 3000;
      if (filterPrice === 'High') return priceVal > 3000 && priceVal <= 6000;
      if (filterPrice === 'Premium') return priceVal > 6000;
      return true;
    });
  }

  // Beds filter
  if (filterBeds !== 'All') {
    filteredProperties = filteredProperties.filter(p => p.beds === filterBeds);
  }

  // Baths filter
  if (filterBaths !== 'All') {
    filteredProperties = filteredProperties.filter(p => p.baths === filterBaths);
  }

  // Sorting
  if (sortBy === 'priceAsc') {
    filteredProperties.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
  } else if (sortBy === 'priceDesc') {
    filteredProperties.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
  }

  const displayCity = language === 'arabic' ? (translatedCities[userCity] || userCity) : userCity;

  return (
    <div className="absolute inset-0 bg-background dark:bg-gray-950 flex flex-col transition-colors">
      {/* Header */}
      <div className="flex items-center gap-4 px-6 pt-12 pb-4 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 shadow-sm z-20 transition-colors">
        <BackButton />
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">{t('Housing', 'السكن')}</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">{displayCity}</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-8">
        {/* Filters and Search Triggers */}
        <div className="flex gap-2 px-6 py-5 overflow-x-auto no-scrollbar items-center">
          {/* Advanced Filter Sheet Toggle */}
          <button
            onClick={() => setShowFilters(true)}
            className={`px-4 py-2.5 rounded-full text-[13px] font-bold flex items-center gap-1.5 transition-all shadow-sm shrink-0 border bg-accent/10 dark:bg-accent/20 text-primary dark:text-accent border-accent/20 active:scale-95 cursor-pointer`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>
            {t('Filters', 'تصفية')}
            {(filterPrice !== 'All' || filterBeds !== 'All' || filterBaths !== 'All' || sortBy !== 'default') && (
              <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
            )}
          </button>

          {filters.map(filter => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-5 py-2.5 rounded-full text-[13px] font-semibold whitespace-nowrap transition-all shadow-sm ${activeFilter === filter.id ? 'bg-primary dark:bg-accent text-white dark:text-primary' : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-850 border border-gray-200 dark:border-gray-800'}`}
            >
              {filter.title}
            </button>
          ))}
        </div>

        {/* Listings Feed container */}
        <div className="flex flex-col gap-5 px-6">
          {/* Post Listing Promo Banner card */}
          <motion.div
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.985 }}
            onClick={() => navigate('AddListing')}
            className="bg-gradient-to-r from-primary via-primary/95 to-accent dark:from-gray-900 dark:to-accent/35 rounded-3xl p-5 shadow-lg border border-transparent dark:border-gray-800 cursor-pointer flex justify-between items-center relative overflow-hidden"
          >
            <div className="z-10 flex-1 pl-2">
              <h3 className="font-bold text-white text-[16px] mb-1">{t('Post your listing!', 'أضف إعلان سكنك الآن!')}</h3>
              <p className="text-white/80 dark:text-gray-300 text-xs">{t('Do you have a vacant room or house? Rent it out.', 'هل تملك سكنًا شاغرًا أو تبحث عن شريك؟ اعرضه هنا.')}</p>
            </div>
            <div className="w-12 h-12 bg-white/20 dark:bg-accent/25 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-inner">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            </div>
          </motion.div>

          {/* List of properties */}
          {filteredProperties.map((prop, listIdx) => {
            const isCustom = !prop.ownerAvatar?.includes('unsplash.com') && prop.ownerName !== 'Mohamed Hassan';
            return (
              <motion.div
                key={prop._idx}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(listIdx * 0.05, 0.3) }}
                whileTap={{ scale: 0.985 }}
                className="bg-white dark:bg-gray-900 rounded-[24px] p-3 shadow-sm border border-gray-100 dark:border-gray-800 cursor-pointer group transition-colors relative"
                onClick={() => {
                  setSelectedHousing({
                    title: prop.title,
                    titleAr: prop.titleAr || prop.title,
                    location: prop.location,
                    locationAr: prop.locationAr || prop.location,
                    price: prop.price,
                    priceAr: prop.priceAr || prop.price,
                    beds: prop.beds,
                    baths: prop.baths,
                    type: prop.type,
                    img: prop.img,
                    ownerName: prop.ownerName || 'Mohamed Hassan',
                    ownerAvatar: prop.ownerAvatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
                    descriptionEn: prop.descriptionEn || 'A comfortable and well-maintained unit in a prime location. Fully furnished with modern amenities including air conditioning, washing machine, and high-speed internet. Close to public transport and supermarkets.',
                    descriptionAr: prop.descriptionAr || 'وحدة مريحة ومُعتنى بها في موقع متميز. مفروشة بالكامل بمرافق حديثة تشمل تكييف وغسالة وإنترنت عالي السرعة. قريبة من وسائل المواصلات والسوبر ماركت.',
                    mapUrl: prop.mapUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(prop.location)}`
                  });
                  navigate('HousingDetails');
                }}
              >
                <div className="w-full h-[180px] rounded-[16px] overflow-hidden relative mb-4">
                  <img src={prop.img} alt={prop.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  
                  <div className={`absolute top-3 ${language === 'arabic' ? 'left-3' : 'right-3'} bg-white/95 dark:bg-gray-900/95 backdrop-blur-md px-3 py-1.5 rounded-full text-sm font-bold text-primary dark:text-accent shadow-sm`}>
                    {language === 'arabic' ? prop.priceAr : prop.price} <span className="text-[10px] text-gray-500 dark:text-gray-400 font-medium">{t('/ month', '/ شهر')}</span>
                  </div>

                  {/* CUSTOM NEW TAG BADGE */}
                  {isCustom && (
                    <span className="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                      {t('NEW', 'جديد')}
                    </span>
                  )}

                  {/* Heart save toggle */}
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleSaveListing(prop); }}
                    className={`absolute top-3 ${language === 'arabic' ? 'right-3' : 'left-3'} bg-white/90 dark:bg-gray-800/90 backdrop-blur-md p-2 rounded-full transition-all shadow-sm active:scale-90`}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24"
                      fill={savedListings.some(item => item.title === prop.title && item.location === prop.location) ? '#E86A58' : 'none'}
                      stroke={savedListings.some(item => item.title === prop.title && item.location === prop.location) ? '#E86A58' : 'currentColor'}
                      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                      className={savedListings.some(item => item.title === prop.title && item.location === prop.location) ? '' : 'text-gray-400 dark:text-gray-500'}
                    >
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                    </svg>
                  </button>
                </div>
                <div className="px-2 pb-2">
                  <h3 className="text-[17px] font-bold text-gray-900 dark:text-white leading-tight mb-1.5">{language === 'arabic' ? prop.titleAr : prop.title}</h3>
                  <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400 mb-4">
                    <MapPin size={14} className="text-accent" />
                    <span className="text-sm font-medium">{language === 'arabic' ? prop.locationAr : prop.location}</span>
                  </div>
                  <div className="flex items-center gap-5 border-t border-gray-100 dark:border-gray-800 pt-3.5">
                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/></svg>
                      <span className="text-sm font-medium">{prop.beds} {t('Bed', 'سرير')}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-.5C4.683 3 4 3.683 4 4.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/><line x1="10" y1="5" x2="8" y2="7"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="7" y1="19" x2="7" y2="21"/><line x1="17" y1="19" x2="17" y2="21"/></svg>
                      <span className="text-sm font-medium">{prop.baths} {t('Bath', 'حمام')}</span>
                    </div>
                    <button
                      className="ml-auto bg-primary dark:bg-accent text-white dark:text-primary text-xs font-bold px-4 py-2 rounded-full active:scale-95 transition-transform"
                      onClick={(e) => { e.stopPropagation(); navigate('ChatList'); }}
                    >
                      {t('Contact', 'تواصل')}
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}

          {filteredProperties.length === 0 && (
            <div className="text-center text-gray-500 dark:text-gray-400 py-16">
              <div className="text-5xl mb-4">🏠</div>
              <p className="font-semibold">{language === 'arabic' ? `لا توجد نتائج مطابقة لخيارات التصفية` : `No properties match the selected filters`}</p>
            </div>
          )}
        </div>
      </div>

      {/* Advanced Filter Modal Sheet */}
      <AnimatePresence>
        {showFilters && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowFilters(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm z-40"
            />
            {/* Bottom Sheet */}
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="absolute bottom-0 left-0 right-0 max-h-[85%] bg-white dark:bg-gray-900 rounded-t-[32px] z-50 px-6 pt-5 pb-8 flex flex-col shadow-2xl border-t border-transparent dark:border-gray-800 overflow-y-auto"
            >
              {/* Notch */}
              <div className="w-12 h-1.5 bg-gray-200 dark:bg-gray-800 rounded-full mx-auto mb-6 shrink-0" />
              
              <div className="flex justify-between items-center mb-6 shrink-0">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">{t('Filter & Sort', 'تصفية وترتيب')}</h2>
                <button 
                  onClick={() => {
                    setFilterPrice('All');
                    setFilterBeds('All');
                    setFilterBaths('All');
                    setSortBy('default');
                  }}
                  className="text-xs font-bold text-red-500 hover:text-red-600 active:scale-95 transition-transform"
                >
                  {t('Reset All', 'إعادة ضبط')}
                </button>
              </div>
              
              <div className="flex flex-col gap-6 flex-1">
                {/* Price Range Selection */}
                <div>
                  <h3 className="text-[15px] font-bold text-primary dark:text-accent mb-3">{t('Budget Range (EGP)', 'نطاق الإيجار الشهري')}</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'All', title: t('Any Budget', 'أي سعر') },
                      { id: 'Low', title: t('Under 1,500 EGP', 'أقل من ١,٥٠٠ ج.م') },
                      { id: 'Mid', title: t('1,500 - 3,000 EGP', '١,٥٠٠ - ٣,٠٠٠ ج.م') },
                      { id: 'High', title: t('3,000 - 6,000 EGP', '٣,٠٠٠ - ٦,٠٠٠ ج.م') },
                      { id: 'Premium', title: t('6,000 EGP+', 'أكثر من ٦,٠٠٠ ج.م') }
                    ].map(pOpt => (
                      <button
                        key={pOpt.id}
                        onClick={() => setFilterPrice(pOpt.id as any)}
                        className={`py-3 px-2 rounded-2xl text-xs font-bold border transition-all text-center ${filterPrice === pOpt.id ? 'bg-primary dark:bg-accent text-white dark:text-primary border-primary dark:border-accent shadow-sm' : 'bg-gray-50 dark:bg-gray-850 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-100 dark:border-gray-800'}`}
                      >
                        {pOpt.title}
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* Beds Counter */}
                <div>
                  <h3 className="text-[15px] font-bold text-primary dark:text-accent mb-3">{t('Beds Count', 'عدد السرائر')}</h3>
                  <div className="flex gap-2">
                    {['All', 1, 2, 3].map(val => (
                      <button
                        key={val}
                        onClick={() => setFilterBeds(val as any)}
                        className={`flex-1 py-3.5 rounded-2xl text-sm font-bold border transition-all ${filterBeds === val ? 'bg-primary dark:bg-accent text-white dark:text-primary border-primary dark:border-accent' : 'bg-gray-50 dark:bg-gray-850 text-gray-700 dark:text-gray-300 border-gray-100 dark:border-gray-800'}`}
                      >
                        {val === 'All' ? t('Any', 'الكل') : `${val} ${t('Bed', 'سرير')}`}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Baths Counter */}
                <div>
                  <h3 className="text-[15px] font-bold text-primary dark:text-accent mb-3">{t('Baths Count', 'عدد الحمامات')}</h3>
                  <div className="flex gap-2">
                    {['All', 1, 2].map(val => (
                      <button
                        key={val}
                        onClick={() => setFilterBaths(val as any)}
                        className={`flex-1 py-3.5 rounded-2xl text-sm font-bold border transition-all ${filterBaths === val ? 'bg-primary dark:bg-accent text-white dark:text-primary border-primary dark:border-accent' : 'bg-gray-50 dark:bg-gray-850 text-gray-700 dark:text-gray-300 border-gray-100 dark:border-gray-800'}`}
                      >
                        {val === 'All' ? t('Any', 'الكل') : `${val} ${t('Bath', 'حمام')}`}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sort Options */}
                <div>
                  <h3 className="text-[15px] font-bold text-primary dark:text-accent mb-3">{t('Sort Listings By', 'ترتيب العروض حسب')}</h3>
                  <div className="flex flex-col gap-2">
                    {[
                      { id: 'default', title: t('Recommended', 'المقترح') },
                      { id: 'priceAsc', title: t('Price: Low to High', 'السعر: من الأقل للأعلى') },
                      { id: 'priceDesc', title: t('Price: High to Low', 'السعر: من الأعلى للأقل') }
                    ].map(opt => (
                      <button
                        key={opt.id}
                        onClick={() => setSortBy(opt.id as any)}
                        className={`py-3.5 px-4 rounded-2xl text-sm font-bold border transition-all text-right flex items-center justify-between ${sortBy === opt.id ? 'bg-primary dark:bg-accent text-white dark:text-primary border-primary dark:border-accent' : 'bg-gray-50 dark:bg-gray-850 text-gray-700 dark:text-gray-300 border-gray-100 dark:border-gray-800'}`}
                      >
                        <span>{opt.title}</span>
                        {sortBy === opt.id && (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* CTA Button */}
              <div className="mt-8 shrink-0">
                <AppButton onPress={() => setShowFilters(false)}>{t('Apply Filters', 'تطبيق التصفية')}</AppButton>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── FACILITIES DATA (shared) ─────────────────────────────────────────────────
const ALL_FACILITIES: Record<string, Facility[]> = {
  'Tanta': [
    { nameEn: 'Tanta University Hospital', nameAr: 'مستشفى جامعة طنطا', category: 'Hospitals',
      addressEn: 'El Geish St, Tanta', addressAr: 'شارع الجيش، طنطا', rating: 4.2, phone: '+20 40 333 1234',
      img: 'https://lh3.googleusercontent.com/gps-cs-s/APNQkAE3hBp-BdKohpG8fnqJjK4zXvfmIWm80ZTNhet1Qm9yvnEa2yP6caY0dbOGsmrPqnADQZrzjoR8qL5a5G_bejJeZkDtVuapSmni4PXNXjv3Pv9JVPs96imv1dnHXJvAIxIFQt8QMg=s1360-w1360-h1020-rw',
      descriptionEn: 'One of the largest university hospitals in the Delta region, offering comprehensive medical services across all specialties with modern equipment.',
      descriptionAr: 'أحد أكبر المستشفيات الجامعية في منطقة الدلتا، يقدم خدمات طبية شاملة في جميع التخصصات بمعدات حديثة.',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Tanta+University+Hospital' },
    { nameEn: 'Al-Mowasat Hospital', nameAr: 'مستشفى المواساة', category: 'Hospitals',
      addressEn: 'Moheb St, Tanta', addressAr: 'شارع محب، طنطا', rating: 4.5, phone: '+20 40 334 5678',
      img: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80',
      descriptionEn: 'A well-known private hospital in Tanta providing high-quality healthcare with experienced medical staff and modern facilities.',
      descriptionAr: 'مستشفى خاص معروف في طنطا يقدم رعاية صحية عالية الجودة بكادر طبي متمرس ومرافق حديثة.',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Al+Mowasat+Hospital+Tanta' },
    { nameEn: 'Tanta Sports Club', nameAr: 'نادي طنطا الرياضي', category: 'Clubs',
      addressEn: 'Nadi St, Tanta', addressAr: 'شارع النادي، طنطا', rating: 4.6, phone: '+20 40 335 9012',
      img: 'https://lh3.googleusercontent.com/gps-cs-s/APNQkAGuAlmsSZEheNUPjDICGd653zODXRNG1FDo6z22TnqxkwAEmtFcu83gIROgUyO7_sjMdPMzhkYM1I98C-9sEaM4V0JHDd3SJW-qKZ6OThD9KaawTR1MWePVoCVsOhyjk2CrBch-=s1360-w1360-h1020-rw',
      descriptionEn: 'The main sporting hub of Tanta with football pitches, tennis courts, a swimming pool, and excellent social facilities for families.',
      descriptionAr: 'المركز الرياضي الرئيسي في طنطا مع ملاعب كرة قدم وتنس وحمام سباحة ومرافق اجتماعية ممتازة للعائلات.',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Tanta+Sports+Club' },
    { nameEn: 'Gharbia Sporting Club', nameAr: 'نادي الغربية الرياضي', category: 'Clubs',
      addressEn: 'Saied St, Tanta', addressAr: 'شارع سعيد، طنطا', rating: 4.3, phone: '+20 40 336 3456',
      img: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&q=80',
      descriptionEn: 'A popular sports and social club offering diverse activities for youth and families in the heart of Gharbia governorate.',
      descriptionAr: 'نادٍ رياضي واجتماعي شهير يقدم أنشطة متنوعة للشباب والعائلات في قلب محافظة الغربية.',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Gharbia+Sporting+Club' },
    { nameEn: 'Tanta Railway Station', nameAr: 'محطة قطار طنطا', category: 'Transport',
      addressEn: 'Mahatta Sq, Tanta', addressAr: 'ميدان المحطة، طنطا', rating: 4.0, phone: '+20 40 337 7890',
      img: 'https://lh3.googleusercontent.com/gps-cs-s/APNQkAGEfg8MA143LDuIlgqDL4MPUgaHNh5V3F9i6hp5ysBrqr7f-6ARYGhN3vRI540UHX3Tv37qoYPZgSa5jbyxxhvZ9Yy4ap2wlWdF-mVpMDAkbA43lxf1lqjTOxAURsF3DDPXi35s=s1360-w1360-h1020-rw',
      descriptionEn: 'The central railway station of Tanta connecting the city to Cairo, Alexandria, and all major Delta cities with frequent daily trains.',
      descriptionAr: 'محطة السكك الحديدية المركزية في طنطا التي تربط المدينة بالقاهرة والإسكندرية وجميع مدن الدلتا الرئيسية.',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Tanta+Railway+Station' },
    { nameEn: 'Tanta Spearby Terminal', nameAr: 'موقف سبرباي طنطا', category: 'Transport',
      addressEn: 'Ring Road, Tanta', addressAr: 'الطريق الدائري، طنطا', rating: 3.7,
      img: 'https://i.ytimg.com/vi/joUj77WNJBw/maxresdefault.jpg',
      descriptionEn: 'The main bus terminal connecting Tanta to cities across Egypt with affordable intercity bus services.',
      descriptionAr: 'محطة الحافلات الرئيسية التي تربط طنطا بمدن مصر المختلفة بخدمات حافلات بين المدن بأسعار معقولة.',
      mapUrl: 'https://maps.app.goo.gl/b83cN2P1cionvWJC9' },
  ],
  'Cairo': [
    { nameEn: 'Kasr Al Ainy Hospital', nameAr: 'مستشفى القصر العيني', category: 'Hospitals',
      addressEn: 'Al Mounira, Cairo', addressAr: 'المنيرة، القاهرة', rating: 4.1, phone: ' 02 23643524',
      img: 'https://i1-e.pinimg.com/1200x/e4/b8/7c/e4b87c376c1808cc41d06108f1e77b69.jpg',
      descriptionEn: 'One of Egypt\'s oldest and most prestigious teaching hospitals, part of Cairo University, offering world-class medical care.',
      descriptionAr: 'أحد أقدم وأعرق المستشفيات التعليمية في مصر، تابع لجامعة القاهرة، يقدم رعاية طبية على مستوى عالمي.',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Kasr+Al+Ainy+Hospital+Cairo' },
    { nameEn: 'Dar Al Fouad Hospital', nameAr: 'مستشفى دار الفؤاد', category: 'Hospitals',
      addressEn: '6th of October, Cairo', addressAr: '٦ أكتوبر، القاهرة', rating: 4.7, phone: '+20 01119983339 ',
      img: 'https://i1-e.pinimg.com/736x/7e/a8/3e/7ea83e07e54b1ec6c8da13472cc4b7ef.jpg',
      descriptionEn: 'A leading private hospital in Egypt with JCI accreditation, offering the latest medical technology and specialist care.',
      descriptionAr: 'مستشفى خاص رائد في مصر حاصل على اعتماد JCI، يقدم أحدث التقنيات الطبية والرعاية المتخصصة.',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Dar+Al+Fouad+Hospital+Cairo' },
    { nameEn: 'Al Ahly Sporting Club', nameAr: 'النادي الأهلي', category: 'Clubs',
      addressEn: 'Gezira, Cairo', addressAr: 'الجزيرة، القاهرة', rating: 4.8, phone: '+20 2 2735 7777',
      img: 'https://i1-e.pinimg.com/1200x/1b/de/f2/1bdef262233cb4ffa5f0e1a6c58557b4.jpg',
      descriptionEn: 'Egypt\'s most famous sports club offering world-class facilities including Olympic pools, tennis courts, and fitness centers.',
      descriptionAr: 'أشهر نادٍ رياضي في مصر يقدم مرافق على مستوى عالمي تشمل حمامات سباحة أولمبية وملاعب تنس ومراكز لياقة.',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Al+Ahly+Club+Cairo' },
    { nameEn: 'Zamalek SC', nameAr: 'نادي الزمالك', category: 'Clubs',
      addressEn: 'Mit Aqba, Cairo', addressAr: 'ميت عقبة، القاهرة', rating: 4.6, phone: '+20 2 3760 4444',
      img: 'https://i1-e.pinimg.com/736x/4e/a9/31/4ea931c0b22d0b936ef2844aeb3c009b.jpg',
      descriptionEn: 'One of Africa\'s top sporting clubs with exceptional facilities for football, tennis, swimming and various other sports.',
      descriptionAr: 'أحد أبرز الأندية الرياضية في أفريقيا بمرافق استثنائية لكرة القدم والتنس والسباحة والرياضات المختلفة.',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Zamalek+Club+Cairo' },
    { nameEn: 'Ramses Railway Station', nameAr: 'محطة رمسيس', category: 'Transport',
      addressEn: 'Ramses Sq, Cairo', addressAr: 'ميدان رمسيس، القاهرة', rating: 4.3, phone: '+20 2 2575 5555',
      img: 'https://i1-e.pinimg.com/1200x/a9/f6/1b/a9f61bc17540d69ca212fafc9d14c011.jpg',
      descriptionEn: 'Cairo\'s main railway station connecting the capital to all Egyptian cities, handling millions of passengers annually.',
      descriptionAr: 'المحطة الرئيسية للقاهرة تربط العاصمة بجميع المدن المصرية وتخدم ملايين المسافرين سنوياً.',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Ramses+Railway+Station+Cairo' },
    { nameEn: 'Cairo Metro', nameAr: 'مترو القاهرة', category: 'Transport',
      addressEn: 'Greater Cairo', addressAr: 'القاهرة الكبرى', rating: 4.5, phone: '+20 2 2574 2555',
      img: 'https://images.unsplash.com/photo-1581262208435-41726149a759?w=600&q=80',
      descriptionEn: 'Africa\'s first metro system connecting Greater Cairo with fast, affordable and reliable urban transport across 3 lines.',
      descriptionAr: 'أول نظام مترو في أفريقيا يربط القاهرة الكبرى بنقل حضري سريع وميسور التكلفة وموثوق عبر 3 خطوط.',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Cairo+Metro' },
  ],
  'Alexandria': [
    { nameEn: 'Alexandria University Hospital', nameAr: 'مستشفى جامعة الإسكندرية', category: 'Hospitals',
      addressEn: 'Azarita, Alexandria', addressAr: 'الأزاريطة، الإسكندرية', rating: 4.0, phone: '+20 3 487 0000',
      img: 'https://auhospitals.alexu.edu.eg/wp-content/themes/auhospitals/images/hospitals/11.JPG',
      descriptionEn: 'The main teaching hospital of Alexandria University, providing comprehensive healthcare and advanced medical research.',
      descriptionAr: 'المستشفى التعليمي الرئيسي لجامعة الإسكندرية، يقدم رعاية صحية شاملة وبحثاً طبياً متقدماً.',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Alexandria+University+Hospital' },
    { nameEn: 'El Shatby Hospital', nameAr: 'مستشفى الشاطبي', category: 'Hospitals',
      addressEn: 'El Shatby, Alexandria', addressAr: 'الشاطبي، الإسكندرية', rating: 4.2, phone: '+20 3 425 2222',
      img: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=600&q=80',
      descriptionEn: 'A leading hospital in Alexandria known for maternity and pediatric care, located along the beautiful Mediterranean coast.',
      descriptionAr: 'مستشفى رائد في الإسكندرية معروف برعاية الأمومة والطفولة، يقع على ساحل البحر المتوسط الجميل.',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=El+Shatby+Hospital+Alexandria' },
    { nameEn: 'Sporting Club', nameAr: 'نادي سبورتنج', category: 'Clubs',
      addressEn: 'Sporting, Alexandria', addressAr: 'سبورتنج، الإسكندرية', rating: 4.7, phone: '+20 3 542 3333',
      img: 'https://www.etltravel.com/wp-content/uploads/2015/02/alexandria-sporting-club-2-1.jpg',
      descriptionEn: 'Alexandria\'s most prestigious sporting and social club offering top-tier facilities right by the Mediterranean Sea.',
      descriptionAr: 'أرقى الأندية الرياضية والاجتماعية في الإسكندرية يقدم مرافق عالية المستوى بجوار البحر المتوسط مباشرة.',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Sporting+Club+Alexandria' },
    { nameEn: 'Smouha SC', nameAr: 'نادي سموحة', category: 'Clubs',
      addressEn: 'Smouha, Alexandria', addressAr: 'سموحة، الإسكندرية', rating: 4.5, phone: '+20 3 428 8888',
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZvrrbfcoRHMnOKS1OWpsgangI6K-HvAc48Q&s',
      descriptionEn: 'A popular family-friendly club in the upscale Smouha district with excellent sports, pools, and social venues.',
      descriptionAr: 'نادٍ شعبي صديق للعائلات في حي سموحة الراقي مع رياضات ممتازة وحمامات سباحة وأماكن اجتماعية.',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Smouha+Club+Alexandria' },
    { nameEn: 'Sidi Gaber Railway Station', nameAr: 'محطة سيدي جابر', category: 'Transport',
      addressEn: 'Sidi Gaber, Alexandria', addressAr: 'سيدي جابر، الإسكندرية', rating: 4.2, phone: '+20 3 426 1111',
      img: 'https://www.arabcont.com/Images/ProjectImage/Gaber01.jpg',
      descriptionEn: 'Alexandria\'s second major railway station in the eastern district, convenient for trains to Cairo and Delta cities.',
      descriptionAr: 'المحطة الثانية الرئيسية في الإسكندرية في الحي الشرقي، مناسبة للقطارات إلى القاهرة ومدن الدلتا.',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Sidi+Gaber+Station+Alexandria' },
    { nameEn: 'Alexandria Tram', nameAr: 'ترام الإسكندرية', category: 'Transport',
      addressEn: 'Alexandria Corniche', addressAr: 'كورنيش الإسكندرية', rating: 4.0,
      img: 'https://media.elwatannews.com/media/img/Medium/2026/5/20/2026_5_20_13_38_53_381.jpg',
      descriptionEn: 'The historic Alexandria tram — Africa\'s oldest tram network, offering a scenic and affordable way to explore the city.',
      descriptionAr: 'ترام الإسكندرية التاريخي — أقدم شبكة ترام في أفريقيا، يوفر طريقة مميزة وبأسعار معقولة لاستكشاف المدينة.',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Alexandria+Tram' },
  ],
  'El mansoura': [
    { nameEn: 'Mansoura University Hospital', nameAr: 'مستشفى جامعة المنصورة', category: 'Hospitals',
      addressEn: 'Gomhouriya St, Mansoura', addressAr: 'شارع الجمهورية، المنصورة', rating: 4.4, phone: '+20 50 233 0000',
      img: 'https://lh3.googleusercontent.com/gps-cs-s/APNQkAFeqf0HIcnCyLGvHpVoydtRdj4LYnMfz_O6BRIAKRlcC74kW9q5DItBqC96bvW0Ub2eLykQc8javvTjAm8dO-zbr8qwAGlzcwdNdaSYVpAYcko9tUag35FCh2v0lba3VbtCxLNjVg=s1360-w1360-h1020-rw',
      descriptionEn: 'A world-renowned medical center and teaching hospital, famous for its kidney transplant program and advanced oncology department.',
      descriptionAr: 'مركز طبي ومستشفى تعليمي ذو شهرة عالمية، اشتهر ببرنامج زرع الكلى وقسم الأورام المتقدم.',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Mansoura+University+Hospital' },
    { nameEn: 'Mansoura International Hospital', nameAr: 'مستشفى المنصورة الدولي', category: 'Hospitals',
      addressEn: 'New Mansoura, Mansoura', addressAr: 'المنصورة الجديدة', rating: 4.3, phone: '+20 50 256 7890',
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTixdrNFcJboFkroYEiOtBTPMyTy98IN2y5uw&s',
      descriptionEn: 'A modern private hospital providing comprehensive specialist healthcare with the latest medical equipment.',
      descriptionAr: 'مستشفى خاص حديث يقدم رعاية صحية متخصصة شاملة بأحدث المعدات الطبية.',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Mansoura+International+Hospital' },
    { nameEn: 'Mansoura Sporting Club', nameAr: 'نادي المنصورة الرياضي', category: 'Clubs',
      addressEn: 'Touriel, Mansoura', addressAr: 'توريل، المنصورة', rating: 4.5, phone: '+20 50 234 1234',
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdDmPTSUjgS0SMQdRvPlEBh0hMfHmxo8ZjTA&s',
      descriptionEn: 'The premier sports and social club in Mansoura with excellent facilities for football, swimming, tennis, and family activities.',
      descriptionAr: 'النادي الرياضي والاجتماعي الأول في المنصورة بمرافق ممتازة لكرة القدم والسباحة والتنس والأنشطة العائلية.',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Mansoura+Sporting+Club' },
    { nameEn: 'Geziret El Rose Club', nameAr: 'نادي جزيرة الورد', category: 'Clubs',
      addressEn: 'Nile Island, Mansoura', addressAr: 'جزيرة النيل، المنصورة', rating: 4.3, phone: '+20 50 235 5678',
      img: 'https://i.ytimg.com/vi/OvQw-pgre9c/maxresdefault.jpg',
      descriptionEn: 'A unique riverside club on a Nile island offering sports, dining, and entertainment with beautiful water views.',
      descriptionAr: 'نادٍ فريد على ضفاف النيل في جزيرة يقدم الرياضة والمطاعم والترفيه مع مناظر مائية جميلة.',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Geziret+El+Rose+Club+Mansoura' },
    { nameEn: 'Mansoura Railway Station', nameAr: 'محطة قطار المنصورة', category: 'Transport',
      addressEn: 'Station St, Mansoura', addressAr: 'شارع المحطة، المنصورة', rating: 3.9, phone: '+20 50 233 3333',
      img: 'https://gate.ahram.org.eg/Media/News/2018/1/20/19_2018-636520114856394228-639.jpg',
      descriptionEn: 'The main railway station connecting Mansoura to Cairo, Alexandria, and all major cities in the Delta region.',
      descriptionAr: 'المحطة الرئيسية التي تربط المنصورة بالقاهرة والإسكندرية وجميع المدن الرئيسية في منطقة الدلتا.',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Mansoura+Railway+Station' },
    { nameEn: 'Mansoura Microbus Hub', nameAr: 'موقف ميكروباص المنصورة', category: 'Transport',
      addressEn: 'El Gomhoreya St, Mansoura', addressAr: 'شارع الجمهورية، المنصورة', rating: 3.6,
      img: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&q=80',
      descriptionEn: 'The central microbus hub covering all districts of Mansoura and nearby towns with frequent and affordable services.',
      descriptionAr: 'مركز الميكروباص المركزي الذي يغطي جميع أحياء المنصورة والبلدات المجاورة بخدمات متكررة وبأسعار معقولة.',
      mapUrl: 'https://maps.app.goo.gl/pJveDMFujGHcajqV7' },
  ],
};

export function PublicFacilities() {
  const { user, language, navigate, setSelectedFacility } = useContext(AppContext);
  const userCity = user?.city || 'Tanta';
  const t = (en: string, ar: string) => language === 'arabic' ? ar : en;
  const [activeTab, setActiveTab] = useState<'Hospitals' | 'Clubs' | 'Transport'>('Hospitals');

  const tabs = [
    { id: 'Hospitals' as const, title: t('Hospitals', 'مستشفيات'), color: 'bg-red-500', lightColor: 'bg-red-50', textColor: 'text-red-600', icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
    )},
    { id: 'Clubs' as const, title: t('Clubs', 'نوادي'), color: 'bg-green-500', lightColor: 'bg-green-50', textColor: 'text-green-600', icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 2v20M2 12h20"/></svg>
    )},
    { id: 'Transport' as const, title: t('Transport', 'مواصلات'), color: 'bg-blue-500', lightColor: 'bg-blue-50', textColor: 'text-blue-600', icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>
    )},
  ];

  const translatedCities: Record<string, string> = {
    'Tanta': 'طنطا', 'Cairo': 'القاهرة',
    'Alexandria': 'الإسكندرية', 'El mansoura': 'المنصورة'
  };

  const cityFacilities = ALL_FACILITIES[userCity] || ALL_FACILITIES['Tanta'];
  const filtered = cityFacilities.filter(f => f.category === activeTab);
  const displayCity = language === 'arabic' ? (translatedCities[userCity] || userCity) : userCity;
  const activeTabInfo = tabs.find(t => t.id === activeTab)!;

  return (
    <div className="absolute inset-0 bg-background dark:bg-gray-950 flex flex-col transition-colors">
      {/* Header */}
      <div className="px-6 pt-12 pb-5 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 shadow-sm z-20 transition-colors">
        <div className="flex items-center gap-4 mb-4">
          <BackButton />
          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">{t('Public Facilities', 'المرافق العامة')}</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1"><MapPin size={12}/>{displayCity}</p>
          </div>
        </div>
        {/* Colored tab pills */}
        <div className="flex gap-3">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-2.5 rounded-2xl text-[13px] font-bold transition-all flex flex-col items-center gap-1 ${activeTab === tab.id ? `${tab.color} text-white shadow-md` : `${tab.lightColor} dark:bg-gray-800/80 ${tab.textColor}`}`}
            >
              <span>{tab.icon}</span>
              <span>{tab.title}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-8 pt-4">
        <div className="flex flex-col gap-4 px-6">
          {filtered.map((facility, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.06 }}
              className="bg-white dark:bg-gray-900 rounded-[20px] overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800 cursor-pointer active:scale-[0.98] transition-transform"
              onClick={() => { setSelectedFacility(facility); navigate('FacilityDetails'); }}
            >
              {/* Image */}
              <div className="w-full h-36 overflow-hidden relative">
                <img src={facility.img} alt={facility.nameEn} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"/>
                {/* Category badge */}
                <div className={`absolute top-3 ${language === 'arabic' ? 'left-3' : 'right-3'} ${activeTabInfo.color} text-white text-[11px] font-bold px-2.5 py-1 rounded-full`}>
                  {activeTabInfo.title}
                </div>
                {/* Rating on image */}
                <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-black/50 backdrop-blur-sm rounded-full px-2 py-0.5">
                  <Star size={10} fill="#FBBF24" className="text-yellow-400"/>
                  <span className="text-white text-xs font-bold">{facility.rating}</span>
                </div>
              </div>
              {/* Info */}
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-[15px] font-bold text-gray-900 dark:text-white leading-tight flex-1">
                    {language === 'arabic' ? facility.nameAr : facility.nameEn}
                  </h3>
                  <ChevronRight size={18} className="text-gray-400 dark:text-gray-500 shrink-0 mt-0.5"/>
                </div>
                <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400 text-sm mt-1.5">
                  <MapPin size={13} className="text-accent shrink-0"/>
                  <span>{language === 'arabic' ? facility.addressAr : facility.addressEn}</span>
                </div>
                {facility.phone && (
                  <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400 text-sm mt-1">
                    <Phone size={13} className="text-accent shrink-0"/>
                    <span>{facility.phone}</span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}

          {filtered.length === 0 && (
            <div className="text-center text-gray-500 dark:text-gray-400 py-16">
              <div className="text-5xl mb-4">🔍</div>
              <p className="font-semibold">{language === 'arabic' ? `لا يوجد ${activeTabInfo.title} في ${displayCity}` : `No ${activeTab.toLowerCase()} found in ${userCity}`}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function FacilityDetails() {
  const { selectedFacility, language, goBack } = useContext(AppContext);
  const t = (en: string, ar: string) => language === 'arabic' ? ar : en;

  if (!selectedFacility) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-background">
        <AppButton onPress={goBack}>{t('Go Back', 'رجوع')}</AppButton>
      </div>
    );
  }

  const f = selectedFacility;
  const categoryColors: Record<string, { bg: string; text: string; light: string }> = {
    Hospitals: { bg: 'bg-red-500', text: 'text-red-600', light: 'bg-red-50' },
    Clubs:     { bg: 'bg-green-500', text: 'text-green-600', light: 'bg-green-50' },
    Transport: { bg: 'bg-blue-500', text: 'text-blue-600', light: 'bg-blue-50' },
  };
  const col = categoryColors[f.category];
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(language === 'arabic' ? f.nameAr : f.nameEn)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="absolute inset-0 bg-background dark:bg-gray-950 flex flex-col overflow-y-auto transition-colors">
      {/* Hero Image */}
      <div className="relative w-full h-64 shrink-0">
        <img src={f.img} alt={f.nameEn} className="w-full h-full object-cover"/>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20"/>
        {/* Back button */}
        <div
          className={`absolute top-12 ${language === 'arabic' ? 'right-4' : 'left-4'} bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-full flex items-center px-3 py-1.5 gap-1 cursor-pointer shadow-md active:scale-95 transition-transform`}
          onClick={goBack}
        >
          <BackButton />
          <span className="text-sm font-semibold text-gray-800 dark:text-gray-200 -ml-1">{t('Back', 'رجوع')}</span>
        </div>
        {/* Category badge */}
        <div className={`absolute bottom-4 ${language === 'arabic' ? 'right-4' : 'left-4'} ${col.bg} text-white text-xs font-bold px-3 py-1.5 rounded-full`}>
          {t(f.category, f.category === 'Hospitals' ? 'مستشفى' : f.category === 'Clubs' ? 'نادي' : 'مواصلات')}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 bg-white dark:bg-gray-900 rounded-t-3xl -mt-5 z-10 px-6 pt-6 pb-10 shadow-[0_-8px_30px_rgba(0,0,0,0.10)] dark:shadow-[0_-8px_30px_rgba(0,0,0,0.40)] border-t border-transparent dark:border-gray-800">
        {/* Name + Rating */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white leading-tight flex-1">
            {language === 'arabic' ? f.nameAr : f.nameEn}
          </h1>
          <div className={`flex items-center gap-1.5 ${col.light} dark:bg-gray-850 ${col.text} dark:text-accent px-3 py-1.5 rounded-xl shrink-0`}>
            <Star size={14} fill="currentColor"/>
            <span className="font-bold text-sm">{f.rating}</span>
          </div>
        </div>

        {/* Address */}
        <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-2">
          <MapPin size={15} className="text-accent shrink-0"/>
          <span className="text-sm">{language === 'arabic' ? f.addressAr : f.addressEn}</span>
        </div>

        {/* Phone */}
        {f.phone && (
          <a href={`tel:${f.phone}`} className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-5">
            <Phone size={15} className="text-accent shrink-0"/>
            <span className="text-sm">{f.phone}</span>
          </a>
        )}

        {/* Quick action buttons */}
        <div className="flex gap-3 mb-6">
          <a
            href={`tel:${f.phone || ''}`}
            className={`flex-1 ${col.bg} text-white rounded-2xl py-3 flex items-center justify-center gap-2 font-semibold text-sm active:scale-95 transition-transform`}
          >
            <Phone size={16}/>
            {t('Call', 'اتصل')}
          </a>
          <button
            onClick={() => window.open(f.mapUrl, '_blank')}
            className="flex-1 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-2xl py-3 flex items-center justify-center gap-2 font-semibold text-sm active:scale-95 transition-transform border border-transparent dark:border-gray-750"
          >
            <MapPin size={16}/>
            {t('Directions', 'الاتجاهات')}
          </button>
        </div>

        {/* About */}
        <h3 className="text-lg font-bold text-primary dark:text-accent mb-2">{t('About', 'عن المكان')}</h3>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-[15px] mb-6">
          {language === 'arabic' ? f.descriptionAr : f.descriptionEn}
        </p>

        {/* Map */}
        <h3 className="text-lg font-bold text-primary dark:text-accent mb-3">{t('Location', 'الموقع')}</h3>
        <div className="w-full h-48 rounded-[20px] overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800 mb-4">
          <iframe
            src={mapSrc}
            width="100%" height="100%"
            style={{ border: 0 }}
            allowFullScreen loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}

export function PersonalData() {
  const { user, language, navigate } = useContext(AppContext);
  const t = (en: string, ar: string) => language === 'arabic' ? ar : en;
  const userName = user?.name || '';
  const userCity = user?.city || 'Tanta';
  const userAvatar = user?.avatar || '';

  const translatedCities: Record<string, string> = {
    'Tanta': 'طنطا', 'Cairo': 'القاهرة',
    'Alexandria': 'الإسكندرية', 'El mansoura': 'المنصورة'
  };
  const displayCity = language === 'arabic' ? (translatedCities[userCity] || userCity) : userCity;

  const displayEmail = user?.email || (user?.authMethod === 'google' ? `${userName.toLowerCase().replace(/\s+/g, '')}@gmail.com` : 'user@example.com');
  const displayPhone = user?.phone || (user?.authMethod === 'google' ? t('Linked to Google', 'مرتبط بـ Google') : '+20 123 456 7890');
  const displayMethod = user?.authMethod === 'google' ? 'Google' : (user?.authMethod === 'email' ? t('Email & Phone', 'البريد والهاتف') : t('Standard', 'اعتيادي'));

  const fields = [
    { icon: '👤', labelEn: 'Full Name', labelAr: 'الاسم الكامل', value: userName || t('Not set', 'غير محدد'), color: 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400' },
    { icon: '📞', labelEn: 'Phone Number', labelAr: 'رقم الهاتف', value: displayPhone, color: 'bg-green-50 dark:bg-green-950/40 text-green-600 dark:text-green-400' },
    { icon: '✉️', labelEn: 'Email Address', labelAr: 'البريد الإلكتروني', value: displayEmail, color: 'bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400' },
    { icon: '📍', labelEn: 'City', labelAr: 'المدينة', value: displayCity, color: 'bg-orange-50 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400' },
    { icon: '🔑', labelEn: 'Auth Method', labelAr: 'طريقة تسجيل الدخول', value: displayMethod, color: 'bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400' },
  ];

  return (
    <div className="absolute inset-0 bg-background dark:bg-gray-950 flex flex-col transition-colors">
      {/* Header */}
      <div className="px-6 pt-12 pb-6 bg-primary dark:bg-gray-900 transition-colors">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center cursor-pointer" onClick={() => navigate('Profile')}>
            <BackButton />
          </div>
          <h1 className="text-xl font-bold text-white dark:text-white">{t('Personal Data', 'البيانات الشخصية')}</h1>
        </div>
        {/* Avatar + name in header */}
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-white/30 dark:border-gray-800 shrink-0">
            {userAvatar
              ? <img src={userAvatar} alt="" className="w-full h-full object-cover" />
              : <div className="w-full h-full bg-white/20 flex items-center justify-center text-white text-2xl font-bold">{userName?.[0]?.toUpperCase() || '?'}</div>
            }
          </div>
          <div>
            <p className="text-white font-bold text-lg">{userName || t('User', 'مستخدم')}</p>
            <p className="text-white/60 dark:text-gray-400 text-sm">{displayCity}</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6 -mt-4">
        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-sm overflow-hidden border border-gray-100 dark:border-gray-800/80">
          {fields.map((field, idx) => (
            <div key={idx}>
              <div className="flex items-center gap-4 p-4">
                <div className={`w-11 h-11 rounded-2xl ${field.color} flex items-center justify-center text-lg shrink-0`}>
                  {field.icon}
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-400 dark:text-gray-500 font-semibold mb-0.5">{language === 'arabic' ? field.labelAr : field.labelEn}</p>
                  <p className="font-semibold text-gray-900 dark:text-white text-[15px]">{field.value}</p>
                </div>
              </div>
              {idx < fields.length - 1 && <div className="h-px bg-gray-100 dark:bg-gray-800 mx-4" />}
            </div>
          ))}
        </div>

        <button
          onClick={() => navigate('EditProfile')}
          className="w-full mt-6 py-4 bg-primary dark:bg-accent text-white dark:text-primary rounded-2xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
          {t('Edit Profile', 'تعديل الحساب')}
        </button>
      </div>
    </div>
  );
}

export function SavedHousing() {
  const { language, navigate, savedListings, toggleSaveListing, setSelectedHousing } = useContext(AppContext);
  const t = (en: string, ar: string) => language === 'arabic' ? ar : en;

  return (
    <div className="absolute inset-0 bg-background dark:bg-gray-950 flex flex-col transition-colors">
      <div className="flex items-center gap-4 px-6 pt-12 pb-4 bg-white dark:bg-gray-900 border-b border-transparent dark:border-gray-800 shadow-sm dark:shadow-none z-20 transition-colors">
        <BackButton />
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">{t('Saved Housing', 'السكن المحفوظ')}</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">{savedListings.length} {t('properties', 'عقار')}</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-4">
        {savedListings.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-20">
            <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-5">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </div>
            <h3 className="text-lg font-bold text-gray-700 dark:text-gray-300 mb-2">{t('No saved housing yet', 'لا يوجد سكن محفوظ بعد')}</h3>
            <p className="text-gray-400 dark:text-gray-500 text-sm mb-6">{t('Browse housing and tap ❤️ to save', 'تصفح السكن واضغط ❤️ للحفظ')}</p>
            <button onClick={() => navigate('Housing')} className="bg-primary text-white px-6 py-3 rounded-full font-semibold text-sm active:scale-95 transition-transform">
              {t('Browse Housing', 'تصفح السكن')}
            </button>
          </div>
        ) : savedListings.map((prop, idx) => (
          <div
            key={idx}
            onClick={() => {
              setSelectedHousing(prop);
              navigate('HousingDetails');
            }}
            className="bg-white dark:bg-gray-900 rounded-[24px] p-3 shadow-sm border border-gray-100 dark:border-gray-800 transition-colors cursor-pointer hover:shadow-md active:scale-[0.985] transition-all"
          >
            <div className="w-full h-[160px] rounded-[16px] overflow-hidden relative mb-3">
              <img src={prop.img} alt="" className="w-full h-full object-cover" />
              <div className={`absolute top-3 ${language === 'arabic' ? 'left-3' : 'right-3'} bg-white/95 dark:bg-gray-900/95 backdrop-blur-md px-3 py-1.5 rounded-full text-sm font-bold text-primary dark:text-accent shadow-sm transition-colors`}>
                {language === 'arabic' ? prop.priceAr : prop.price}
                <span className="text-[10px] text-gray-500 dark:text-gray-400 font-medium"> {t('/ mo', '/ شهر')}</span>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleSaveListing(prop);
                }}
                className={`absolute top-3 ${language === 'arabic' ? 'right-3' : 'left-3'} bg-white/90 dark:bg-gray-900/90 backdrop-blur-md p-2 rounded-full shadow-sm active:scale-90 transition-transform`}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#ef4444" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </button>
            </div>
            <div className="px-1 pb-1">
              <h3 className="text-[16px] font-bold text-gray-900 dark:text-white mb-1">{language === 'arabic' ? prop.titleAr : prop.title}</h3>
              <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400 mb-3">
                <MapPin size={13} className="text-accent" />
                <span className="text-sm">{language === 'arabic' ? prop.locationAr : prop.location}</span>
              </div>
              <div className="flex items-center gap-4 border-t border-gray-100 dark:border-gray-800 pt-2.5">
                <span className="text-sm text-gray-600 dark:text-gray-300 flex items-center gap-1.5">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/></svg>
                  {prop.beds} {t('Bed', 'سرير')}
                </span>
                <span className="text-sm text-gray-600 dark:text-gray-300 flex items-center gap-1.5">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-.5C4.683 3 4 3.683 4 4.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/><line x1="2" y1="12" x2="22" y2="12"/></svg>
                  {prop.baths} {t('Bath', 'حمام')}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate('ChatList');
                  }}
                  className="ml-auto bg-primary/10 dark:bg-accent/20 text-primary dark:text-accent text-xs font-bold px-3 py-1.5 rounded-full active:scale-95 transition-transform"
                >
                  {t('Contact', 'تواصل')}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function EditProfile() {
  const { user, setUser, goBack, language } = useContext(AppContext);
  const t = (en: string, ar: string) => language === 'arabic' ? ar : en;
  const [name, setName] = useState(user?.name || '');
  const [avatar, setAvatar] = useState(user?.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (ev.target?.result) setAvatar(ev.target.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    if (user) {
      setUser({ ...user, name, avatar, email, phone });
    } else {
      setUser({ name, avatar, city: 'Tanta', email, phone });
    }
    goBack();
  };

  return (
    <div className="absolute inset-0 bg-background dark:bg-gray-950 flex flex-col transition-colors">
      <div className="flex items-center gap-4 px-6 pt-12 pb-4 bg-white dark:bg-gray-900 border-b border-transparent dark:border-gray-800 shadow-sm dark:shadow-none z-20 transition-colors">
        <BackButton />
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">{t('Edit Profile', 'تعديل الحساب')}</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-6">
        <div className="flex flex-col items-center mt-6">
          {/* Hidden real file input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />
          {/* Avatar tap to open gallery */}
          <div
            className="w-28 h-28 rounded-[32px] overflow-hidden shadow-lg border-4 border-white dark:border-gray-800 relative cursor-pointer"
            onClick={() => fileInputRef.current?.click()}
          >
            <img src={avatar} alt="Profile" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-1">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <polyline points="21 15 16 10 5 21"/>
              </svg>
              <span className="text-white font-semibold text-xs">{t('Change', 'تغيير')}</span>
            </div>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-3 font-medium">{t('Tap to choose from gallery', 'اضغط لاختيار من المعرض')}</p>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-gray-900 dark:text-gray-300 px-1">{t('Full Name', 'الاسم الكامل')}</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-2xl border border-gray-200 dark:border-gray-850 bg-white dark:bg-gray-900 py-3.5 px-4 text-[15px] text-gray-900 dark:text-white outline-none focus:border-primary dark:focus:border-accent transition-colors shadow-sm"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-gray-900 dark:text-gray-300 px-1">{t('Phone Number', 'رقم الهاتف')}</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-2xl border border-gray-200 dark:border-gray-850 bg-white dark:bg-gray-900 py-3.5 px-4 text-[15px] text-gray-900 dark:text-white outline-none focus:border-primary dark:focus:border-accent transition-colors shadow-sm"
            placeholder="+20 1XX XXX XXXX"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-gray-900 dark:text-gray-300 px-1">{t('Email Address', 'البريد الإلكتروني')}</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-2xl border border-gray-200 dark:border-gray-850 bg-white dark:bg-gray-900 py-3.5 px-4 text-[15px] text-gray-900 dark:text-white outline-none focus:border-primary dark:focus:border-accent transition-colors shadow-sm"
            placeholder="example@gmail.com"
          />
        </div>

        <div className="mt-auto pb-4 pt-10">
          <AppButton onPress={handleSave}>{t('Save Changes', 'حفظ التغييرات')}</AppButton>
        </div>
      </div>
    </div>
  );
}

export function PlaceDetails() {
  const { selectedPlace, language, goBack } = useContext(AppContext);
  const t = (en: string, ar: string) => language === 'arabic' ? ar : en;

  if (!selectedPlace) {
    return (
      <div className="absolute inset-0 bg-background dark:bg-gray-950 flex flex-col items-center justify-center transition-colors">
        <p className="text-gray-900 dark:text-white">{t('Place not found', 'المكان غير موجود')}</p>
        <AppButton onPress={goBack} className="mt-4">{t('Go Back', 'رجوع')}</AppButton>
      </div>
    );
  }

  const handleOpenMap = () => {
    window.open(selectedPlace.mapUrl, '_blank');
  };

  const mapQuery = language === 'arabic' ? selectedPlace.titleAr : selectedPlace.titleEn;
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="absolute inset-0 bg-background dark:bg-gray-950 flex flex-col overflow-y-auto transition-colors">
      <div className="relative w-full h-72 shrink-0">
        <img src={selectedPlace.img} alt={selectedPlace.titleEn} className="w-full h-full object-cover" />
        <div className="absolute top-12 left-6 bg-white/70 dark:bg-gray-900/70 backdrop-blur-md rounded-full pr-4 p-1 flex items-center shadow-lg transition-transform active:scale-95 cursor-pointer z-10" onClick={goBack}>
          <BackButton />
          <span className={`font-semibold text-gray-800 dark:text-white ${language === 'arabic' ? 'mr-1' : '-ml-1'} text-sm`}>{t('Back', 'رجوع')}</span>
        </div>
      </div>
      
      <div className="flex-1 bg-white dark:bg-gray-900 border-t border-transparent dark:border-gray-800/60 rounded-t-3xl -mt-6 z-10 px-6 pt-8 pb-10 flex flex-col shadow-[0_-8px_30px_rgba(0,0,0,0.12)] dark:shadow-none transition-colors">
        <div className="flex justify-between items-start mb-4">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white leading-tight w-4/5">{language === 'arabic' ? selectedPlace.titleAr : selectedPlace.titleEn}</h1>
          <div className="flex gap-1 text-yellow-500 mt-1">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <span className="text-sm font-bold text-gray-800 dark:text-gray-200 ml-1">{selectedPlace.stars}.0</span>
          </div>
        </div>

        <h3 className="text-lg font-bold text-primary dark:text-accent mb-3 mt-4">{t('About', 'حول')}</h3>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-[15px] mb-6">
          {language === 'arabic' ? selectedPlace.descriptionAr : selectedPlace.descriptionEn}
        </p>

        <h3 className="text-lg font-bold text-primary dark:text-accent mb-3">{t('Location', 'الموقع')}</h3>
        <div className="w-full h-48 rounded-[20px] overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800 mb-6 shrink-0">
          <iframe 
            src={mapSrc}
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        <div className="mt-auto pt-4 shrink-0">
          <AppButton onPress={handleOpenMap} className="w-full flex items-center justify-center gap-2">
            <MapPin size={20} />
            {t('Open in external map', 'فتح في خريطة خارجية')}
          </AppButton>
        </div>
      </div>
    </div>
  );
}

// ─── CHAT LIST ───────────────────────────────────────────────────────────────

const MOCK_CONTACTS = [
  {
    id: '1',
    name: 'Ahmed Hassan',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    lastMessage: 'Is the apartment still available?',
    lastMessageAr: 'هل الشقة لا تزال متاحة؟',
    time: '10:32 AM',
    unread: 2,
    type: 'owner' as const,
  },
  {
    id: '2',
    name: 'Sara Mohamed',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    lastMessage: 'Yes! Come visit tomorrow at 3pm',
    lastMessageAr: 'نعم! تعال بالزيارة غدًا الساعة 3 عصرًا',
    time: 'Yesterday',
    unread: 0,
    type: 'owner' as const,
  },
  {
    id: '3',
    name: 'Mughtareb Support',
    avatar: logoImg,
    lastMessage: 'Welcome! How can we help you today?',
    lastMessageAr: 'مرحبًا! كيف يمكننا مساعدتك اليوم؟',
    time: 'Mon',
    unread: 1,
    type: 'admin' as const,
  },
  {
    id: '4',
    name: 'Khalid Nabil',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
    lastMessage: 'Looking for roommate for shared housing',
    lastMessageAr: 'أبحث عن شريك للسكن المشترك',
    time: 'Sun',
    unread: 0,
    type: 'student' as const,
  },
];

function BottomNav({ active, onSearchFocus }: { active: 'home' | 'search' | 'chat' | 'profile'; onSearchFocus?: () => void }) {
  const { replace, navigate } = useContext(AppContext);

  const tabs = [
    { id: 'home',    icon: <HomeIcon size={24} />,      onClick: () => replace('Home') },
    { id: 'search',  icon: <Search size={22} />,        onClick: () => { replace('Home'); setTimeout(() => onSearchFocus?.(), 100); } },
    { id: 'chat',    icon: <MessageSquare size={24} />, onClick: () => navigate('ChatList') },
    { id: 'profile', icon: <User size={24} />,          onClick: () => replace('Profile') },
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t border-transparent dark:border-gray-800/40 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] dark:shadow-[0_-10px_40px_rgba(0,0,0,0.3)] rounded-t-3xl pt-2 pb-6 px-8 flex justify-between items-center z-30 transition-colors">
      {tabs.map(tab => {
        const isActive = active === tab.id;
        return (
          <button
            key={tab.id}
            onClick={tab.onClick}
            className="relative flex items-center justify-center transition-all duration-300"
            style={{ width: 56, height: 56, marginTop: isActive ? -24 : 0 }}
          >
            <span
              className={`absolute inset-0 rounded-full transition-all duration-200 ${isActive ? 'bg-primary dark:bg-accent shadow-lg dark:shadow-accent/20' : 'bg-transparent'}`}
            />
            <span className={`relative z-10 transition-colors duration-200 ${isActive ? 'text-white dark:text-primary' : 'text-gray-400 dark:text-gray-500'}`}>
              {tab.icon}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function ChatList() {
  const { navigate, setSelectedChat, language, goBack } = useContext(AppContext);
  const t = (en: string, ar: string) => language === 'arabic' ? ar : en;

  return (
    <div className="absolute inset-0 bg-background dark:bg-gray-950 flex flex-col transition-colors">
      <div className="px-6 pt-12 pb-4 bg-white dark:bg-gray-900 border-b border-transparent dark:border-gray-800 shadow-sm dark:shadow-none z-20 transition-colors">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('Messages', 'الرسائل')}</h1>
      </div>

      <div className="flex-1 overflow-y-auto pb-28">
        <div className="flex flex-col divide-y divide-gray-100 dark:divide-gray-800">
          {MOCK_CONTACTS.map((contact) => (
            <div
              key={contact.id}
              className="flex items-center gap-4 px-6 py-4 bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800/60 active:bg-gray-100 dark:active:bg-gray-800 cursor-pointer transition-colors"
              onClick={() => {
                setSelectedChat(contact);
                navigate('ChatWindow');
              }}
            >
              <div className="relative shrink-0">
                <div className={`w-14 h-14 rounded-full overflow-hidden border-2 ${contact.type === 'admin' ? 'border-primary dark:border-accent bg-primary dark:bg-accent p-1' : 'border-transparent'}`}>
                  <img
                    src={contact.avatar}
                    alt={contact.name}
                    className={`w-full h-full ${contact.type === 'admin' ? 'object-contain brightness-0 invert' : 'object-cover'} rounded-full`}
                  />
                </div>
                {contact.type === 'owner' && (
                  <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-400 rounded-full border-2 border-white dark:border-gray-900" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-gray-900 dark:text-white text-[15px]">{contact.name}</span>
                  <span className="text-xs text-gray-400 dark:text-gray-500 shrink-0 ml-2">{contact.time}</span>
                </div>
                <p className={`text-sm truncate ${contact.unread > 0 ? 'text-gray-800 dark:text-gray-200 font-semibold' : 'text-gray-500 dark:text-gray-400'}`}>
                  {language === 'arabic' ? contact.lastMessageAr : contact.lastMessage}
                </p>
              </div>

              {contact.unread > 0 && (
                <div className="w-6 h-6 bg-primary dark:bg-accent rounded-full flex items-center justify-center shrink-0">
                  <span className="text-white dark:text-primary text-xs font-bold">{contact.unread}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <BottomNav active="chat" />
    </div>
  );
}

// ─── CHAT WINDOW ─────────────────────────────────────────────────────────────

interface Message {
  id: string;
  text: string;
  textAr: string;
  fromMe: boolean;
  time: string;
  type?: 'text' | 'image';
  img?: string;
}

const MOCK_MESSAGES: Record<string, Message[]> = {
  '1': [
    { id: '1', text: 'Hello! I saw your listing for the studio apartment.', textAr: 'مرحباً! رأيت إعلانك للشقة الاستوديو.', fromMe: false, time: '10:20 AM' },
    { id: '2', text: 'Hi! Yes it\'s still available. Would you like to see it?', textAr: 'مرحباً! نعم لا تزال متاحة. هل تريد رؤيتها؟', fromMe: true, time: '10:22 AM' },
    { id: '3', text: 'Is the apartment still available?', textAr: 'هل الشقة لا تزال متاحة؟', fromMe: false, time: '10:32 AM' },
  ],
  '2': [
    { id: '1', text: 'Can I schedule a visit to see the room?', textAr: 'هل يمكنني تحديد موعد لزيارة الغرفة؟', fromMe: true, time: 'Yesterday 2:15 PM' },
    { id: '2', text: 'Yes! Come visit tomorrow at 3pm', textAr: 'نعم! تعال بالزيارة غدًا الساعة 3 عصرًا', fromMe: false, time: 'Yesterday 2:20 PM' },
  ],
  '3': [
    { id: '1', text: 'Welcome to Mughtareb! We are here to help you find the best housing and facilities in your city.', textAr: 'مرحبًا بك في مغترب! نحن هنا لمساعدتك في إيجاد أفضل السكن والمرافق في مدينتك.', fromMe: false, time: 'Mon 9:00 AM' },
    { id: '2', text: 'Welcome! How can we help you today?', textAr: 'مرحبًا! كيف يمكننا مساعدتك اليوم؟', fromMe: false, time: 'Mon 9:01 AM' },
  ],
  '4': [
    { id: '1', text: 'Looking for roommate for shared housing near university', textAr: 'أبحث عن شريك للسكن المشترك بالقرب من الجامعة', fromMe: false, time: 'Sun 6:00 PM' },
  ],
};

export function ChatWindow() {
  const { selectedChat, goBack, user, language } = useContext(AppContext);
  const t = (en: string, ar: string) => language === 'arabic' ? ar : en;
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<Message[]>(
    selectedChat ? (MOCK_MESSAGES[selectedChat.id] || []) : []
  );
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  if (!selectedChat) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-background dark:bg-gray-950">
        <p className="text-gray-500 dark:text-gray-400">{t('No chat selected', 'لم يتم اختيار محادثة')}</p>
      </div>
    );
  }

  const handleSend = () => {
    const trimmed = inputText.trim();
    if (!trimmed) return;
    const newMsg: Message = {
      id: Date.now().toString(),
      text: trimmed,
      textAr: trimmed,
      fromMe: true,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages(prev => [...prev, newMsg]);
    setInputText('');

    // Trigger typing indicator
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);

      const textLower = trimmed.toLowerCase();
      let replyEn = "";
      let replyAr = "";

      // Context-aware auto reply matching
      if (
        textLower.includes('سعر') || 
        textLower.includes('بكام') || 
        textLower.includes('كم الإيجار') || 
        textLower.includes('ميزانية') ||
        textLower.includes('سعره') ||
        textLower.includes('price') ||
        textLower.includes('cost') ||
        textLower.includes('how much')
      ) {
        replyEn = "The monthly rent is fully inclusive of electricity, water, high-speed internet, and maintenance. There are no hidden fees!";
        replyAr = "الإيجار الشهري شامل بالكامل للكهرباء والمياه والإنترنت السريع والصيانة. لا توجد أي رسوم خفية أو إضافية يا صديقي!";
      } else if (
        textLower.includes('مكان') || 
        textLower.includes('موقع') || 
        textLower.includes('جامعة') || 
        textLower.includes('عنوان') ||
        textLower.includes('قريب') ||
        textLower.includes('الكلية') ||
        textLower.includes('location') ||
        textLower.includes('address') ||
        textLower.includes('university') ||
        textLower.includes('near')
      ) {
        replyEn = "It is extremely close to the campus - only a 5-minute walk! The neighborhood is very quiet, safe, and has plenty of supermarkets and cafes nearby.";
        replyAr = "السكن قريب جداً من مجمع الكليات والجامعة، حوالي 5 دقائق فقط مشياً! المنطقة هادئة جداً وآمنة وبها سوبرماركت وكافيهات بجوارك.";
      } else if (
        textLower.includes('حجز') || 
        textLower.includes('أشوف') || 
        textLower.includes('زيارة') || 
        textLower.includes('معاينة') ||
        textLower.includes('visit') ||
        textLower.includes('book') ||
        textLower.includes('view') ||
        textLower.includes('inspect')
      ) {
        replyEn = "Of course! I would be happy to show you around. Can you come tomorrow afternoon around 4 PM for an inspection?";
        replyAr = "بالتأكيد! يسعدني جداً استقبالك لمعاينة السكن. هل يناسبك الحضور غداً بعد العصر حوالي الساعة 4 مساءً للمعاينة؟";
      } else if (
        textLower.includes('سلام') || 
        textLower.includes('مرحبا') || 
        textLower.includes('أهلا') || 
        textLower.includes('سلام عليكم') || 
        textLower.includes('hello') ||
        textLower.includes('hi') ||
        textLower.includes('hey')
      ) {
        replyEn = `Hello! Welcome to Moghtareb. How can I help you today regarding the property?`;
        replyAr = `وعليكم السلام وأهلاً بك في تطبيق مغترب! كيف يمكنني مساعدتك اليوم بخصوص هذا السكن؟`;
      } else {
        const generalReplies = [
          { 
            en: "Thank you for your message! I'm happy to answer any questions you have about the rooms and availability.", 
            ar: "شكراً لرسالتك الطيبة! أنا سعيد جداً بالإجابة على أي استفسار لديك بخصوص الغرف المتاحة والخدمات." 
          },
          { 
            en: "Got it! Let me double check the availability calendar and get back to you in a moment.", 
            ar: "وصلت رسالتك! دعني أتحقق من جدول التوافر والسرير الشاغر وسأرد عليك حالاً." 
          },
          { 
            en: "That sounds perfect! Let's arrange all the details to make your stay comfortable.", 
            ar: "هذا رائع جداً! دعنا نرتب كافة التفاصيل لتكون إقامتك معنا مريحة ومميزة." 
          }
        ];
        const pick = generalReplies[Math.floor(Math.random() * generalReplies.length)];
        replyEn = pick.en;
        replyAr = pick.ar;
      }

      const replyMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: replyEn,
        textAr: replyAr,
        fromMe: false,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, replyMsg]);
    }, 2000);
  };

  const isAdmin = selectedChat.type === 'admin';

  return (
    <div className="absolute inset-0 bg-background dark:bg-gray-950 flex flex-col transition-colors">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 pt-12 pb-4 bg-white dark:bg-gray-900 border-b border-transparent dark:border-gray-800 shadow-sm dark:shadow-none z-20 transition-colors">
        <button onClick={goBack} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 transition-colors">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={language === 'arabic' ? 'rotate-180' : ''}>
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <div className={`w-11 h-11 rounded-full overflow-hidden border-2 shrink-0 ${isAdmin ? 'border-primary dark:border-accent bg-primary dark:bg-accent p-1' : 'border-gray-200 dark:border-gray-850'}`}>
          <img
            src={selectedChat.avatar}
            alt={selectedChat.name}
            className={`w-full h-full rounded-full ${isAdmin ? 'object-contain brightness-0 invert' : 'object-cover'}`}
          />
        </div>
        <div className="flex-1">
          <p className="font-bold text-gray-900 dark:text-white text-[15px] leading-tight">{selectedChat.name}</p>
          <p className="text-xs text-green-500 font-medium">
            {selectedChat.type === 'owner' ? t('Online', 'متصل الآن') : selectedChat.type === 'admin' ? t('Support', 'الدعم') : t('Student', 'طالب')}
          </p>
        </div>
        <button className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-500 dark:text-gray-400">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.2 }}
            className={`flex ${msg.fromMe ? 'justify-end' : 'justify-start'}`}
          >
            {!msg.fromMe && (
              <div className={`w-8 h-8 rounded-full overflow-hidden shrink-0 mr-2 ${isAdmin ? 'bg-primary dark:bg-accent p-0.5' : ''}`}>
                <img
                  src={selectedChat.avatar}
                  alt=""
                  className={`w-full h-full rounded-full ${isAdmin ? 'object-contain brightness-0 invert' : 'object-cover'}`}
                />
              </div>
            )}
            <div className={`max-w-[72%] ${msg.fromMe ? '' : ''}`}>
              <div className={`px-4 py-3 rounded-2xl text-[14px] leading-relaxed shadow-sm ${
                msg.fromMe
                  ? 'bg-primary dark:bg-accent text-white dark:text-primary rounded-br-sm'
                  : 'bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 rounded-bl-sm border border-gray-100 dark:border-gray-800'
              }`}>
                {language === 'arabic' ? msg.textAr : msg.text}
              </div>
              <p className={`text-[10px] text-gray-400 dark:text-gray-500 mt-1 ${msg.fromMe ? 'text-right' : 'text-left'}`}>
                {msg.time}
              </p>
            </div>
          </motion.div>
        ))}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="flex justify-start"
          >
            <div className={`w-8 h-8 rounded-full overflow-hidden shrink-0 mr-2 ${isAdmin ? 'bg-primary dark:bg-accent p-0.5' : ''}`}>
              <img
                src={selectedChat.avatar}
                alt=""
                className={`w-full h-full rounded-full ${isAdmin ? 'object-contain brightness-0 invert' : 'object-cover'}`}
              />
            </div>
            <div className="max-w-[72%]">
              <div className="px-4 py-3 rounded-2xl bg-white dark:bg-gray-900 rounded-bl-sm border border-gray-100 dark:border-gray-800 shadow-sm flex items-center gap-1.5 min-w-[65px] h-[40px] justify-center">
                <span className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0ms', animationDuration: '0.6s' }} />
                <span className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '150ms', animationDuration: '0.6s' }} />
                <span className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '300ms', animationDuration: '0.6s' }} />
              </div>
              <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-1 pl-1" style={{ textAlign: language === 'arabic' ? 'right' : 'left' }}>
                {t('typing...', 'يكتب الآن...')}
              </p>
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 px-4 py-3 flex items-center gap-3 transition-colors">
        <button className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-850 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors shrink-0">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
        </button>
        <div className="flex-1 bg-gray-100 dark:bg-gray-850 rounded-full px-4 py-2.5 flex items-center transition-colors">
          <input
            type="text"
            placeholder={t('Type a message...', 'اكتب رسالة...')}
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') handleSend(); }}
            className="flex-1 bg-transparent text-sm text-gray-800 dark:text-white outline-none placeholder-gray-400 dark:placeholder-gray-500"
          />
        </div>
        <button
          onClick={handleSend}
          className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all ${inputText.trim() ? 'bg-primary dark:bg-accent text-white dark:text-primary shadow-md active:scale-95' : 'bg-gray-200 dark:bg-gray-850 text-gray-400 dark:text-gray-600'}`}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={language === 'arabic' ? 'rotate-180' : ''}>
            <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
          </svg>
        </button>
      </div>
    </div>
  );
}

// ─── Housing Details Screen ──────────────────────────────────────────────────

type BotMsg = { id: string; text: string; textAr: string; fromBot: boolean; time: string };

const BOT_RESPONSES = [
  { en: "Hello! 👋 I'm here to help you with this property. What would you like to know?", ar: "مرحباً! 👋 أنا هنا لمساعدتك بخصوص هذه الوحدة. بماذا تودّ الاستفسار؟" },
  { en: "The unit is available from next week. You can arrange a visit anytime! 🏠", ar: "الوحدة متاحة من الأسبوع القادم. يمكنك ترتيب زيارة في أي وقت! 🏠" },
  { en: "The monthly rent includes water and electricity bills. WiFi is also available.", ar: "الإيجار الشهري يشمل فواتير المياه والكهرباء. كما يتوفر إنترنت واي فاي." },
  { en: "Yes, the building has security 24/7 and a backup generator. 🔒", ar: "نعم، المبنى يضم حراسة 24 ساعة ومولد احتياطي. 🔒" },
  { en: "You can contact the owner directly to schedule a viewing. Would you like his number?", ar: "يمكنك التواصل مع المالك مباشرة لجدولة معاينة. هل تريد رقمه؟" },
];

export function HousingDetails() {
  const { selectedHousing, goBack, language, navigate, setSelectedChat, savedListings, toggleSaveListing } = useContext(AppContext);
  const t = (en: string, ar: string) => language === 'arabic' ? ar : en;
  const [inputText, setInputText] = useState('');
  const [isBotTyping, setIsBotTyping] = useState(false);
  const [activeTab, setActiveTab] = useState<'details' | 'chat'>('details');
  const [imgError, setImgError] = useState(false);
  const [botMsgs, setBotMsgs] = useState<BotMsg[]>([
    {
      id: '0',
      text: "Hello! 👋 I'm the property assistant. Ask me anything about this unit!",
      textAr: "مرحباً! 👋 أنا المساعد الخاص بهذه الوحدة. اسألني أي شيء عنها!",
      fromBot: true,
      time: 'Now'
    }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [botMsgs, isBotTyping]);

  if (!selectedHousing) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-background dark:bg-gray-950">
        <p className="text-gray-500 dark:text-gray-400">{t('No property selected', 'لم يتم تحديد وحدة')}</p>
      </div>
    );
  }

  const h = selectedHousing;
  const isSaved = savedListings.some(item => item.title === h.title && item.location === h.location);

  const handleSend = () => {
    const trimmed = inputText.trim();
    if (!trimmed) return;
    const userMsg: BotMsg = {
      id: Date.now().toString(),
      text: trimmed, textAr: trimmed,
      fromBot: false,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setBotMsgs(prev => [...prev, userMsg]);
    setInputText('');
    setIsBotTyping(true);

    fetch('/api/bot', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        message: trimmed,
        history: botMsgs.map(msg => ({
          sender: msg.fromBot ? 'bot' : 'user',
          text: language === 'arabic' ? msg.textAr : msg.text
        })),
        propertyContext: {
          title: h.title,
          location: h.location,
          price: h.price,
          beds: h.beds,
          baths: h.baths,
          descriptionEn: h.descriptionEn,
          descriptionAr: h.descriptionAr
        },
        language: language === 'arabic' ? 'ar' : 'en'
      })
    })
    .then(res => res.json())
    .then(data => {
      setIsBotTyping(false);
      if (data.fallback) {
        // Fallback to rules/mock responses if API key is not present or error flags fallback
        const pick = BOT_RESPONSES[Math.floor(Math.random() * BOT_RESPONSES.length)];
        setBotMsgs(prev => [...prev, {
          id: Date.now().toString(),
          text: pick.en, textAr: pick.ar,
          fromBot: true,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }]);
      } else {
        setBotMsgs(prev => [...prev, {
          id: Date.now().toString(),
          text: data.reply, textAr: data.reply,
          fromBot: true,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }]);
      }
    })
    .catch(err => {
      console.error('Error connecting to chatbot server:', err);
      setIsBotTyping(false);
      // Fallback to rules/mock responses if error occurs
      const pick = BOT_RESPONSES[Math.floor(Math.random() * BOT_RESPONSES.length)];
      setBotMsgs(prev => [...prev, {
        id: Date.now().toString(),
        text: pick.en, textAr: pick.ar,
        fromBot: true,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    });
  };

  const typeColors: Record<string, string> = {
    Apartment: 'bg-blue-50 text-blue-600',
    Room: 'bg-green-50 text-green-600',
    Shared: 'bg-orange-50 text-orange-600',
    Studio: 'bg-purple-50 text-purple-600',
  };

  return (
    <div className="absolute inset-0 bg-background dark:bg-gray-950 flex flex-col transition-colors">

      {/* Hero image */}
      <div className="relative w-full h-[260px] shrink-0">
        {imgError || !h.img ? (
          <div className="w-full h-full bg-gray-250 dark:bg-gray-800 flex items-center justify-center">
            <HomeIcon size={48} className="text-gray-400" />
          </div>
        ) : (
          <img
            src={h.img}
            alt={h.title}
            className="w-full h-full object-cover"
            onError={() => setImgError(true)}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

        {/* Top bar */}
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-5 pt-11">
          <button
            onClick={goBack}
            className="w-10 h-10 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md active:scale-90 transition-transform text-gray-800 dark:text-white"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={language === 'arabic' ? 'rotate-180' : ''}>
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </button>
          <button
            onClick={() => toggleSaveListing(h)}
            className="w-10 h-10 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md active:scale-90 transition-transform"
          >
            <svg width="20" height="20" viewBox="0 0 24 24"
              fill={isSaved ? '#E86A58' : 'none'}
              stroke={isSaved ? '#E86A58' : 'currentColor'}
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              className={isSaved ? 'text-red-500' : 'text-gray-800 dark:text-white'}
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
        </div>

        {/* Price badge on image */}
        <div className="absolute bottom-4 left-5">
          <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-md px-4 py-2 rounded-full shadow-lg flex items-baseline gap-1 transition-colors">
            <span className="text-primary dark:text-accent font-bold text-lg">{language === 'arabic' ? h.priceAr : h.price}</span>
            <span className="text-gray-400 dark:text-gray-500 text-xs font-medium">{t('/ month', '/ شهر')}</span>
          </div>
        </div>

        {/* Type badge */}
        <div className="absolute bottom-4 right-5">
          <span className={`px-3 py-1.5 rounded-full text-xs font-bold shadow-md ${typeColors[h.type] || 'bg-gray-100 text-gray-600'} bg-white/95 dark:bg-gray-900/95 backdrop-blur-md dark:text-white transition-colors`}>
            {h.type}
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-850 px-6 pt-1 shrink-0 transition-colors">
        {(['details', 'chat'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-3 text-sm font-bold border-b-2 transition-colors ${activeTab === tab ? 'border-primary dark:border-accent text-primary dark:text-accent' : 'border-transparent text-gray-400 dark:text-gray-500'}`}
          >
            {tab === 'details' ? t('Details', 'التفاصيل') : t('Ask the Bot 🤖', 'اسأل البوت 🤖')}
          </button>
        ))}
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'details' ? (
          <motion.div
            key="details"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.22 }}
            className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-5 pb-28"
          >
            {/* Title & location */}
            <div>
              <h1 className="text-[20px] font-bold text-gray-900 dark:text-white leading-tight mb-2">
                {language === 'arabic' ? h.titleAr : h.title}
              </h1>
              <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
                <MapPin size={15} className="text-accent shrink-0" />
                <span className="text-sm font-medium">{language === 'arabic' ? h.locationAr : h.location}</span>
              </div>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: '🛏', label: t('Beds', 'غرف'), value: String(h.beds) },
                { icon: '🚿', label: t('Baths', 'حمامات'), value: String(h.baths) },
                { icon: '🏷', label: t('Type', 'نوع'), value: h.type },
              ].map(stat => (
                <div key={stat.label} className="bg-white dark:bg-gray-900 rounded-2xl p-3.5 text-center shadow-sm border border-gray-100 dark:border-gray-800 transition-colors">
                  <div className="text-2xl mb-1">{stat.icon}</div>
                  <div className="font-bold text-gray-900 dark:text-white text-[13px]">{stat.value}</div>
                  <div className="text-[10px] text-gray-400 dark:text-gray-500 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-800 transition-colors">
              <h3 className="text-[15px] font-bold text-primary dark:text-accent mb-2">{t('About this unit', 'عن هذه الوحدة')}</h3>
              <p className="text-gray-600 dark:text-gray-300 text-[14px] leading-relaxed">
                {language === 'arabic' ? h.descriptionAr : h.descriptionEn}
              </p>
            </div>

            {/* Owner card */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-800 flex items-center gap-4 transition-colors">
              <div className="w-14 h-14 rounded-[18px] overflow-hidden border-2 border-gray-100 dark:border-gray-800 shrink-0">
                {h.ownerAvatar
                  ? <img src={h.ownerAvatar} alt="" className="w-full h-full object-cover" onError={e => { (e.target as HTMLImageElement).style.display='none'; }} />
                  : <div className="w-full h-full bg-primary/10 flex items-center justify-center text-primary text-xl font-bold">{h.ownerName?.[0] || 'O'}</div>
                }
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-400 dark:text-gray-500 font-semibold mb-0.5">{t('Property Owner', 'صاحب الوحدة')}</p>
                <p className="font-bold text-gray-900 dark:text-white">{h.ownerName || 'Owner'}</p>
                <div className="flex items-center gap-1 mt-0.5">
                  <div className="w-2 h-2 rounded-full bg-green-400" />
                  <span className="text-xs text-green-600 font-medium">{t('Online', 'متصل')}</span>
                </div>
              </div>
              <button
                onClick={() => {
                  setSelectedChat({
                    id: '1', name: h.ownerName || 'Owner',
                    avatar: h.ownerAvatar || '',
                    lastMessage: 'Is the apartment still available?',
                    lastMessageAr: 'هل الشقة لا تزال متاحة؟',
                    time: 'Now', unread: 0, type: 'owner'
                  });
                  navigate('ChatWindow');
                }}
                className="bg-primary dark:bg-accent text-white dark:text-primary text-xs font-bold px-4 py-2 rounded-full active:scale-95 transition-transform"
              >
                {t('Message', 'رسالة')}
              </button>
            </div>

            {/* Map */}
            {h.mapUrl && (
              <div>
                <h3 className="text-[15px] font-bold text-primary mb-2">{t('Location', 'الموقع')}</h3>
                <div className="w-full h-44 rounded-[20px] overflow-hidden shadow-sm border border-gray-100">
                  <iframe
                    src={`https://www.google.com/maps?q=${encodeURIComponent(h.location)}&output=embed`}
                    width="100%" height="100%"
                    style={{ border: 0 }}
                    allowFullScreen loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="chat"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.22 }}
            className="flex-1 flex flex-col overflow-hidden"
          >
            {/* Bot info banner */}
            <div className="bg-accent/10 px-5 py-3 flex items-center gap-3 shrink-0 border-b border-accent/20">
              <div className="w-9 h-9 bg-primary rounded-full flex items-center justify-center text-white text-lg shrink-0">
                🤖
              </div>
              <div>
                <p className="text-xs font-bold text-primary">{t('Property Assistant Bot', 'بوت مساعد الوحدة')}</p>
                <p className="text-[10px] text-gray-500">{t('Powered by AI • Always here to help', 'يعمل بالذكاء الاصطناعي • دائماً في خدمتك')}</p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3">
              {botMsgs.map(msg => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.2 }}
                  className={`flex ${msg.fromBot ? 'justify-start' : 'justify-end'}`}
                >
                  {msg.fromBot && (
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-sm mr-2 shrink-0">🤖</div>
                  )}
                  <div className="max-w-[72%]">
                    <div className={`px-4 py-3 rounded-2xl text-[14px] leading-relaxed shadow-sm ${
                      msg.fromBot
                        ? 'bg-white text-gray-800 rounded-bl-sm border border-gray-100'
                        : 'bg-primary text-white rounded-br-sm'
                    }`}>
                      {language === 'arabic' ? msg.textAr : msg.text}
                    </div>
                    <p className={`text-[10px] text-gray-400 mt-1 ${msg.fromBot ? 'text-left' : 'text-right'}`}>{msg.time}</p>
                  </div>
                </motion.div>
              ))}
              {isBotTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.2 }}
                  className="flex justify-start"
                >
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-sm mr-2 shrink-0 font-bold">🤖</div>
                  <div className="max-w-[72%]">
                    <div className="px-4 py-3 rounded-2xl bg-white text-gray-800 rounded-bl-sm border border-gray-100 shadow-sm flex items-center gap-1.5">
                      <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                      <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                      <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick questions */}
            <div className="px-4 pb-2 flex gap-2 overflow-x-auto shrink-0">
              {[
                { en: 'Is it available?', ar: 'هل متاحة؟' },
                { en: 'Bills included?', ar: 'الفواتير مشمولة؟' },
                { en: 'Schedule visit?', ar: 'جدولة زيارة؟' },
              ].map(q => (
                <button
                  key={q.en}
                  onClick={() => setInputText(language === 'arabic' ? q.ar : q.en)}
                  className="px-3 py-1.5 bg-accent/10 text-primary text-xs font-semibold rounded-full whitespace-nowrap border border-accent/20 active:scale-95 transition-transform"
                >
                  {language === 'arabic' ? q.ar : q.en}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="bg-white border-t border-gray-100 px-4 py-3 flex items-center gap-3 shrink-0">
              <div className="flex-1 bg-gray-100 rounded-full px-4 py-2.5 flex items-center">
                <input
                  type="text"
                  placeholder={t('Ask about this property...', 'اسأل عن هذه الوحدة...')}
                  value={inputText}
                  onChange={e => setInputText(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') handleSend(); }}
                  className="flex-1 bg-transparent text-sm text-gray-800 outline-none placeholder-gray-400"
                />
              </div>
              <button
                onClick={handleSend}
                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all ${inputText.trim() ? 'bg-primary text-white shadow-md active:scale-95' : 'bg-gray-200 text-gray-400'}`}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={language === 'arabic' ? 'rotate-180' : ''}>
                  <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom CTA - only on details tab */}
      {activeTab === 'details' && (
        <motion.div
          initial={{ y: 60 }}
          animate={{ y: 0 }}
          className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-4 flex gap-3"
        >
          <button
            onClick={() => setActiveTab('chat')}
            className="flex-1 py-3.5 border-2 border-primary text-primary font-bold rounded-full text-sm active:scale-95 transition-transform flex items-center justify-center gap-2"
          >
            🤖 {t('Ask Bot', 'اسأل البوت')}
          </button>
          <button
            onClick={() => {
              setSelectedChat({
                id: '1', name: h.ownerName || 'Owner',
                avatar: h.ownerAvatar || '',
                lastMessage: 'Is the apartment still available?',
                lastMessageAr: 'هل الشقة لا تزال متاحة؟',
                time: 'Now', unread: 0, type: 'owner'
              });
              navigate('ChatWindow');
            }}
            className="flex-1 py-3.5 bg-primary text-white font-bold rounded-full text-sm active:scale-95 transition-transform flex items-center justify-center gap-2"
          >
            <MessageSquare size={16} /> {t('Contact Owner', 'تواصل مع المالك')}
          </button>
        </motion.div>
      )}
    </div>
  );
}

export function AddListing() {
  const { user, goBack, language, addHousingListing } = useContext(AppContext);
  const userCity = user?.city || 'Tanta';
  const t = (en: string, ar: string) => language === 'arabic' ? ar : en;

  // Form states
  const [title, setTitle] = useState('');
  const [titleAr, setTitleAr] = useState('');
  const [city, setCity] = useState(userCity);
  const [location, setLocation] = useState('');
  const [locationAr, setLocationAr] = useState('');
  const [priceNum, setPriceNum] = useState('');
  const [type, setType] = useState('Apartment');
  const [beds, setBeds] = useState(1);
  const [baths, setBaths] = useState(1);
  const [descriptionEn, setDescriptionEn] = useState('');
  const [descriptionAr, setDescriptionAr] = useState('');

  // Curated premium images picker
  const presetImages = [
    { id: '1', url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&q=80', label: t('Cozy Studio', 'استوديو دافئ') },
    { id: '2', url: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=600&q=80', label: t('Single Room', 'غرفة مستقلة') },
    { id: '3', url: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=600&q=80', label: t('Shared Room', 'غرفة مشتركة') },
    { id: '4', url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&q=80', label: t('Luxury Suite', 'شقة فاخرة') }
  ];
  const [selectedImg, setSelectedImg] = useState(presetImages[0].url);
  const [customImgUrl, setCustomImgUrl] = useState('');

  // Success celebration state
  const [showCelebration, setShowCelebration] = useState(false);

  const handlePost = () => {
    // Basic validations
    if (!title.trim() || !titleAr.trim() || !location.trim() || !locationAr.trim() || !priceNum.trim()) {
      alert(t('Please fill all required fields in Arabic and English.', 'يرجى ملء جميع الحقول المطلوبة باللغتين العربية والإنجليزية.'));
      return;
    }

    const priceEgpVal = parseInt(priceNum.replace(/[^\d]/g, ''), 10) || 0;
    if (priceEgpVal <= 0) {
      alert(t('Price must be greater than 0', 'يجب أن يكون السعر أكبر من 0'));
      return;
    }

    const finalImg = customImgUrl.trim() !== '' ? customImgUrl.trim() : selectedImg;

    // Create listing object
    const newListing: HousingListing = {
      title: title.trim(),
      titleAr: titleAr.trim(),
      location: location.trim(),
      locationAr: locationAr.trim(),
      price: `EGP ${priceEgpVal.toLocaleString()}`,
      priceAr: `${priceEgpVal.toLocaleString()} ج.م`,
      beds,
      baths,
      type,
      img: finalImg,
      ownerName: user?.name || t('User Owner', 'صاحب العقار'),
      ownerAvatar: user?.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
      descriptionEn: descriptionEn.trim() || 'A premium unit loaded with amenities, high-speed WiFi, and quiet environment.',
      descriptionAr: descriptionAr.trim() || 'وحدة سكنية ممتازة مزودة بمرافق متكاملة، إنترنت سريع، وبيئة هادئة.',
      mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.trim())}`,
      city
    };

    addHousingListing(newListing);
    setShowCelebration(true);

    setTimeout(() => {
      setShowCelebration(false);
      goBack();
    }, 2000);
  };

  const cities = ['Tanta', 'Cairo', 'Alexandria', 'El mansoura'];

  return (
    <div className="absolute inset-0 bg-background dark:bg-gray-950 flex flex-col overflow-y-auto transition-colors z-20">
      {/* Header */}
      <div className="flex items-center gap-4 px-6 pt-12 pb-4 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 shadow-sm z-20 transition-colors shrink-0">
        <BackButton />
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">{t('Post a Listing', 'إضافة إعلان سكن')}</h1>
      </div>

      <div className="flex-1 px-6 py-6 flex flex-col gap-6">
        {/* Title fields */}
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-500 dark:text-gray-400">{t('Title (En)*', 'العنوان (بالإنجليزي)*')}</label>
            <input
              type="text"
              placeholder="e.g. Modern Studio"
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="w-full rounded-2xl border border-gray-200 dark:border-gray-850 bg-white dark:bg-gray-900 py-3 px-4 text-sm text-gray-900 dark:text-white outline-none focus:border-primary dark:focus:border-accent"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-500 dark:text-gray-400">{t('Title (Ar)*', 'العنوان (بالعربي)*')}</label>
            <input
              type="text"
              placeholder="مثال: استوديو حديث"
              value={titleAr}
              onChange={e => setTitleAr(e.target.value)}
              className="w-full rounded-2xl border border-gray-200 dark:border-gray-850 bg-white dark:bg-gray-900 py-3 px-4 text-sm text-gray-900 dark:text-white outline-none focus:border-primary dark:focus:border-accent"
            />
          </div>
        </div>

        {/* City and Rent Price */}
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-500 dark:text-gray-400">{t('City*', 'المدينة*')}</label>
            <select
              value={city}
              onChange={e => setCity(e.target.value)}
              className="w-full rounded-2xl border border-gray-250 dark:border-gray-850 bg-white dark:bg-gray-900 py-3 px-4 text-sm text-gray-950 dark:text-white outline-none focus:border-primary dark:focus:border-accent"
            >
              {cities.map(c => (
                <option key={c} value={c}>
                  {c === 'Tanta' ? t('Tanta', 'طنطا') : c === 'Cairo' ? t('Cairo', 'القاهرة') : c === 'Alexandria' ? t('Alexandria', 'الإسكندرية') : t('Mansoura', 'المنصورة')}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-500 dark:text-gray-400">{t('Monthly Rent (EGP)*', 'الإيجار الشهري (ج.م)*')}</label>
            <input
              type="number"
              placeholder="e.g. 2500"
              value={priceNum}
              onChange={e => setPriceNum(e.target.value)}
              className="w-full rounded-2xl border border-gray-200 dark:border-gray-850 bg-white dark:bg-gray-900 py-3 px-4 text-sm text-gray-900 dark:text-white outline-none focus:border-primary dark:focus:border-accent"
            />
          </div>
        </div>

        {/* Detailed Address fields */}
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-500 dark:text-gray-400">{t('Address (En)*', 'العنوان بالتفصيل (En)*')}</label>
            <input
              type="text"
              placeholder="e.g. Moheb St, Tanta"
              value={location}
              onChange={e => setLocation(e.target.value)}
              className="w-full rounded-2xl border border-gray-200 dark:border-gray-850 bg-white dark:bg-gray-900 py-3 px-4 text-sm text-gray-900 dark:text-white outline-none focus:border-primary dark:focus:border-accent"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-500 dark:text-gray-400">{t('Address (Ar)*', 'العنوان بالتفصيل (Ar)*')}</label>
            <input
              type="text"
              placeholder="مثال: شارع محب، طنطا"
              value={locationAr}
              onChange={e => setLocationAr(e.target.value)}
              className="w-full rounded-2xl border border-gray-200 dark:border-gray-850 bg-white dark:bg-gray-900 py-3 px-4 text-sm text-gray-900 dark:text-white outline-none focus:border-primary dark:focus:border-accent"
            />
          </div>
        </div>

        {/* Beds & Baths Pickers */}
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-500 dark:text-gray-400">{t('Beds Count', 'عدد السرائر')}</label>
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => setBeds(b => Math.max(1, b - 1))} className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-bold active:scale-90 select-none">-</button>
              <span className="font-bold text-sm text-gray-900 dark:text-white w-6 text-center">{beds}</span>
              <button type="button" onClick={() => setBeds(b => b + 1)} className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-bold active:scale-90 select-none">+</button>
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-500 dark:text-gray-400">{t('Baths Count', 'عدد الحمامات')}</label>
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => setBaths(b => Math.max(1, b - 1))} className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-bold active:scale-90 select-none">-</button>
              <span className="font-bold text-sm text-gray-900 dark:text-white w-6 text-center">{baths}</span>
              <button type="button" onClick={() => setBaths(b => b + 1)} className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-bold active:scale-90 select-none">+</button>
            </div>
          </div>
        </div>

        {/* Property Type Choice */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-gray-500 dark:text-gray-400">{t('Property Type', 'تصنيف السكن')}</label>
          <div className="flex flex-wrap gap-2">
            {['Apartment', 'Room', 'Shared', 'Studio'].map(tType => (
              <button
                key={tType}
                type="button"
                onClick={() => setType(tType)}
                className={`py-2 px-4 rounded-xl text-xs font-bold border transition-all ${type === tType ? 'bg-primary dark:bg-accent text-white dark:text-primary border-primary dark:border-accent' : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-800'}`}
              >
                {tType === 'Apartment' ? t('Apartment', 'شقة') : tType === 'Room' ? t('Single Room', 'غرفة مستقلة') : tType === 'Shared' ? t('Shared Room', 'غرفة مشتركة') : t('Studio', 'استوديو')}
              </button>
            ))}
          </div>
        </div>

        {/* Visual Gallery Image Picker */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold text-gray-500 dark:text-gray-400">{t('Choose Housing Image Preview', 'اختر صورة توضيحية للسكن')}</label>
          <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
            {presetImages.map(imgObj => (
              <button
                key={imgObj.id}
                type="button"
                onClick={() => {
                  setSelectedImg(imgObj.url);
                  setCustomImgUrl('');
                }}
                className={`flex flex-col shrink-0 w-24 rounded-2xl overflow-hidden border-2 transition-all p-1 bg-white dark:bg-gray-900 ${selectedImg === imgObj.url && customImgUrl === '' ? 'border-primary dark:border-accent shadow-md scale-95' : 'border-transparent opacity-75'}`}
              >
                <img src={imgObj.url} alt="" className="w-full h-14 object-cover rounded-xl mb-1" />
                <span className="text-[10px] text-gray-600 dark:text-gray-300 font-bold block text-center truncate">{imgObj.label}</span>
              </button>
            ))}
          </div>
          {/* Custom image URL option */}
          <input
            type="text"
            placeholder={t('Or paste custom image URL...', 'أو الصق رابط صورة مخصص هنا...')}
            value={customImgUrl}
            onChange={e => {
              setCustomImgUrl(e.target.value);
            }}
            className="w-full rounded-2xl border border-gray-200 dark:border-gray-850 bg-white dark:bg-gray-900 py-3 px-4 text-xs text-gray-900 dark:text-white outline-none focus:border-primary dark:focus:border-accent mt-1"
          />
        </div>

        {/* Description inputs */}
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-500 dark:text-gray-400">{t('Description (En)', 'الوصف (En)')}</label>
            <textarea
              rows={2}
              placeholder="Features, amenities, WiFi, AC..."
              value={descriptionEn}
              onChange={e => setDescriptionEn(e.target.value)}
              className="w-full rounded-2xl border border-gray-200 dark:border-gray-850 bg-white dark:bg-gray-900 py-3 px-4 text-sm text-gray-900 dark:text-white outline-none focus:border-primary dark:focus:border-accent resize-none"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-500 dark:text-gray-400">{t('Description (Ar)', 'الوصف (Ar)')}</label>
            <textarea
              rows={2}
              placeholder="المميزات، الخدمات، تكييف، إنترنت..."
              value={descriptionAr}
              onChange={e => setDescriptionAr(e.target.value)}
              className="w-full rounded-2xl border border-gray-200 dark:border-gray-850 bg-white dark:bg-gray-900 py-3 px-4 text-sm text-gray-900 dark:text-white outline-none focus:border-primary dark:focus:border-accent resize-none"
            />
          </div>
        </div>

        {/* Post CTA */}
        <div className="mt-6 pb-4">
          <AppButton onPress={handlePost}>{t('Publish Listing', 'نشر الإعلان')}</AppButton>
        </div>
      </div>

      {/* SUCCESS CELEBRATION MODAL OVERLAY */}
      <AnimatePresence>
        {showCelebration && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-primary/95 dark:bg-gray-950/98 z-50 flex flex-col items-center justify-center p-6 text-center backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.3, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", bounce: 0.5, delay: 0.1 }}
              className="w-24 h-24 bg-accent dark:bg-accent rounded-full flex items-center justify-center shadow-2xl mb-8"
            >
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </motion.div>
            <motion.h2
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-2xl font-bold text-white mb-2"
            >
              {t('Listing Published!', 'تم نشر الإعلان بنجاح!')}
            </motion.h2>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-white/70 text-sm"
            >
              {t('Your unit is now live in the student feeds.', 'سكنك متوفر الآن لجميع المغتربين والطلاب في القائمة.')}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}