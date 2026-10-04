'use client';
import Image from 'next/image';
import type { ImageProps } from 'next/image';
import { useLanguage } from './language';
export default function LocalizedImage(props: ImageProps) { const {t} = useLanguage(); return <Image {...props} alt={t(props.alt)} />; }
