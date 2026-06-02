import { createContext } from 'react';

export type Screen = 
  | 'Splash' 
  | 'Onboarding' 
  | 'Welcome' 
  | 'SignIn' 
  | 'SignUp' 
  | 'ForgotPassword' 
  | 'Verification' 
  | 'ResetPassword' 
  | 'ChooseCity' 
  | 'Success' 
  | 'Home'
  | 'Profile'
  | 'Housing'
  | 'PublicFacilities'
  | 'FacilityDetails'
  | 'PersonalData'
  | 'SavedHousing'
  | 'EditProfile'
  | 'PlaceDetails'
  | 'ChatList'
  | 'ChatWindow'
  | 'HousingDetails'
  | 'AddListing';

export interface UserData {
  name: string;
  avatar: string;
  city?: string;
  authMethod?: 'google' | 'email';
  email?: string;
  phone?: string;
}

export interface Place {
  titleEn: string;
  titleAr: string;
  img: string;
  stars: number;
  descriptionEn: string;
  descriptionAr: string;
  mapUrl: string;
}

export interface Facility {
  nameEn: string;
  nameAr: string;
  category: 'Hospitals' | 'Clubs' | 'Transport';
  addressEn: string;
  addressAr: string;
  rating: number;
  phone?: string;
  img: string;
  descriptionEn: string;
  descriptionAr: string;
  mapUrl: string;
}

export interface ChatContact {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  lastMessageAr: string;
  time: string;
  unread: number;
  type: 'owner' | 'admin' | 'student';
}

export interface HousingListing {
  title: string;
  titleAr: string;
  location: string;
  locationAr: string;
  price: string;
  priceAr: string;
  beds: number;
  baths: number;
  type: string;
  img: string;
  ownerName?: string;
  ownerAvatar?: string;
  descriptionEn?: string;
  descriptionAr?: string;
  mapUrl?: string;
  city?: string;
}

export interface AppContextType {
  user: UserData | null;
  setUser: (user: UserData | null) => void;
  navigate: (screen: Screen) => void;
  goBack: () => void;
  replace: (screen: Screen) => void;
  history: Screen[];
  language: 'english' | 'arabic';
  setLanguage: (lang: 'english' | 'arabic') => void;
  selectedPlace: Place | null;
  setSelectedPlace: (place: Place | null) => void;
  selectedChat: ChatContact | null;
  setSelectedChat: (chat: ChatContact | null) => void;
  selectedFacility: Facility | null;
  setSelectedFacility: (f: Facility | null) => void;
  selectedHousing: HousingListing | null;
  setSelectedHousing: (h: HousingListing | null) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  housingListings: HousingListing[];
  addHousingListing: (listing: HousingListing) => void;
  resetHousingListings: () => void;
  savedListings: HousingListing[];
  toggleSaveListing: (listing: HousingListing) => void;
}

export const AppContext = createContext<AppContextType>({
  user: null,
  setUser: () => {},
  navigate: () => {},
  goBack: () => {},
  replace: () => {},
  history: [],
  language: 'english',
  setLanguage: () => {},
  selectedPlace: null,
  setSelectedPlace: () => {},
  selectedChat: null,
  setSelectedChat: () => {},
  selectedFacility: null,
  setSelectedFacility: () => {},
  selectedHousing: null,
  setSelectedHousing: () => {},
  darkMode: false,
  toggleDarkMode: () => {},
  housingListings: [],
  addHousingListing: () => {},
  resetHousingListings: () => {},
  savedListings: [],
  toggleSaveListing: () => {},
});