'use client';
import { Printer } from 'lucide-react';
import { useLanguage } from './language';
export function PrintItinerary() {
  const {t}=useLanguage();
  return <button type="button" className="text-link print-itinerary" onClick={()=>window.print()}><Printer size={17} />{t('Print / save itinerary as PDF')}</button>;
}
