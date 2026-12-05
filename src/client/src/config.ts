import { createContext, useContext } from 'react';
export const config = {
  ownerWhatsAppNumber: '', publicPhoneDisplay: import.meta.env.VITE_PUBLIC_PHONE_DISPLAY || '',
  instagramHandle: import.meta.env.VITE_INSTAGRAM_HANDLE || '', email: 'shinaura@gmail.com', website: 'shinauragemsandjewellery.com',
};
export const ConfigContext = createContext(config);
export const useConfig = () => useContext(ConfigContext);
