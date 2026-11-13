// Single client config. Values come from the root .env (VITE_* keys).
export const config = {
  ownerWhatsAppNumber: import.meta.env.VITE_OWNER_WHATSAPP_NUMBER ?? '919344533082',
  publicPhoneDisplay: import.meta.env.VITE_PUBLIC_PHONE_DISPLAY ?? '+91 93445 33082',
  instagramHandle: import.meta.env.VITE_INSTAGRAM_HANDLE ?? 'shinaura_gems',
  email: 'shinaura@gmail.com',
  website: 'shinauragemsandjewellery.com',
};
