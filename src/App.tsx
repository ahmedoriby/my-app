import { useState } from 'react';
import { Screen, AppContext, UserData, Place, ChatContact, Facility, HousingListing } from './types';
import { Splash, Onboarding } from './screens/OnboardingScreens';
import { Welcome, SignIn, SignUp, ForgotPassword, Verification, ResetPassword } from './screens/AuthScreens';
import { ChooseCity, Success, Home, Profile, Housing, PublicFacilities, FacilityDetails, PersonalData, SavedHousing, EditProfile, PlaceDetails, ChatList, ChatWindow, HousingDetails } from './screens/MainScreens';

export default function App() {
  const [history, setHistory] = useState<Screen[]>(['Splash']);
  const [user, setUser] = useState<UserData | null>(null);
  const [language, setLanguage] = useState<'english' | 'arabic'>('english');
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [selectedChat, setSelectedChat] = useState<ChatContact | null>(null);
  const [selectedFacility, setSelectedFacility] = useState<Facility | null>(null);
  const [selectedHousing, setSelectedHousing] = useState<HousingListing | null>(null);

  const currentScreen = history[history.length - 1];
  const navigate = (screen: Screen) => setHistory(prev => [...prev, screen]);
  const goBack = () => setHistory(prev => (prev.length > 1 ? prev.slice(0, -1) : prev));
  const replace = (screen: Screen) => setHistory([screen]);

  return (
    <AppContext.Provider value={{ navigate, goBack, replace, user, setUser, history, language, setLanguage, selectedPlace, setSelectedPlace, selectedChat, setSelectedChat, selectedFacility, setSelectedFacility, selectedHousing, setSelectedHousing }}>
      <div className="flex justify-center items-center flex-col h-screen bg-[#E5E7EB] sm:p-6 w-full" dir={language === 'arabic' ? 'rtl' : 'ltr'}>
        <div className="w-full h-full max-w-[400px] bg-background relative overflow-hidden sm:h-[844px] sm:max-h-full sm:rounded-[40px] shadow-2xl ring-4 ring-gray-900 sm:ring-[12px]">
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
        </div>
      </div>
    </AppContext.Provider>
  );
}