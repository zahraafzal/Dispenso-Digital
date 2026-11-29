export const SITE_URL = 'https://dispenso-digital.vercel.app';
export const SITE_NAME = 'Dispenso Digital';
export const EMAIL = 'Info.dispensodigital@gmail.com';
export const PHONE_DISPLAY = '+92 313 4676025';
export const PHONE_TEL = '+923134676025';
export const WHATSAPP_NUMBER = '923134676025';
export const FORM_ENDPOINT = 'https://formsubmit.co/ajax/Info.dispensodigital@gmail.com';
export const FORM_SUBJECT = 'New website inquiry — Dispenso Digital';

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
