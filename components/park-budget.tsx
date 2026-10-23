'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from './language';
import { calculateParkFees } from '@/lib/travel';
export function ParkBudget() {
  const {t,language}=useLanguage();
  const [travellers,setTravellers]=useState(2);
  const [gorilla,setGorilla]=useState(1);
  const [akagera,setAkagera]=useState(0);
  const [nyungwe,setNyungwe]=useState(false);
  const [chimpanzee,setChimpanzee]=useState(false);
  const [canopy,setCanopy]=useState(false);
  const total=calculateParkFees({travellers,gorilla,akagera,nyungwe,chimpanzee,canopy});
  const money=(value:number)=>new Intl.NumberFormat(language,{style:'currency',currency:'USD',maximumFractionDigits:0}).format(value);
  return <section className="park-budget" aria-labelledby="budget-heading"><div><span className="eyebrow">{t('BUILD A PARK-FEE ESTIMATE')}</span><h2 id="budget-heading">{t('A useful starting number.')}</h2><p>{t('For international adults. This estimates selected park fees only, before transport, lodges, meals and other costs.')}</p><div className="budget-fields"><label>{t('International adult travellers')}<select value={travellers} onChange={e=>setTravellers(Number(e.target.value))}>{Array.from({length:50},(_,i)=><option key={i+1} value={i+1}>{i+1}</option>)}</select></label><label>{t('Gorilla treks per person')}<select value={gorilla} onChange={e=>setGorilla(Number(e.target.value))}>{[0,1,2].map(n=><option key={n}>{n}</option>)}</select></label><label>{t('Akagera day visits')}<select value={akagera} onChange={e=>setAkagera(Number(e.target.value))}>{[0,1,2,3].map(n=><option key={n}>{n}</option>)}</select></label></div><fieldset><legend>{t('One Nyungwe visit')}</legend>{[[nyungwe,setNyungwe,'Park entry'],[chimpanzee,setChimpanzee,'Chimpanzee trekking'],[canopy,setCanopy,'Canopy walk']].map(([value,set,label])=><label key={String(label)} className="checkbox-label"><input type="checkbox" checked={Boolean(value)} onChange={e=>(set as (value:boolean)=>void)(e.target.checked)} />{t(String(label))}</label>)}</fieldset><small>{t('Nyungwe entry is counted once when any Nyungwe activity is selected. Akagera day visits assume you stay outside the park; overnight entry has different rates.')}</small><small>{t('The canopy walk has a minimum charge for two participants, included here for solo travellers.')}</small></div><aside><span className="eyebrow">{t('SELECTED PARK FEES')}</span><output aria-live="polite">{money(total)}</output><p>{t('For your group')} · {money(total/travellers)} {t('per person')}</p><p>{t('This is a fee estimate, not a complete trip price. Children, residents and qualifying citizens may have different rates. Hillsome Trails team confirms eligibility and current fees.')}</p><Link className="button" href="/plan">{t('Get my complete quotation')}<ArrowUpRight size={18} /></Link><Link className="text-link" href="/faq">{t('Pricing questions')}<ArrowUpRight size={16} /></Link></aside></section>;
}
