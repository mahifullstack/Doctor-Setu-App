'use client';

import React from 'react';

export interface SpecialtyItemDef {
  id: string;
  name: string;
  slug: string;
  keywords: string[];
}

export const BROWSE_SPECIALTIES: SpecialtyItemDef[] = [
  { id: 'general-physician', name: 'General Physician', slug: 'general-physician', keywords: ['general', 'physician', 'medicine'] },
  { id: 'dermatology', name: 'Dermatology', slug: 'dermatology', keywords: ['derma', 'skin'] },
  { id: 'obstetrics-gynaecology', name: 'Obstetrics & Gynaecology', slug: 'gynaecology', keywords: ['obstetrics', 'gynae', 'gyneco', 'women'] },
  { id: 'orthopaedics', name: 'Orthopaedics', slug: 'orthopedics', keywords: ['ortho', 'bone', 'joint'] },
  { id: 'ent', name: 'ENT', slug: 'ent', keywords: ['ent', 'ear', 'nose', 'throat'] },
  { id: 'neurology', name: 'Neurology', slug: 'neurology', keywords: ['neurolog', 'brain'] },
  { id: 'cardiology', name: 'Cardiology', slug: 'cardiology', keywords: ['cardio', 'heart'] },
  { id: 'urology', name: 'Urology', slug: 'urology', keywords: ['urolog'] },
  { id: 'gastroenterology', name: 'Gastroenterology / GI', slug: 'gastroenterology', keywords: ['gastro', 'stomach', 'digest'] },
  { id: 'psychiatry', name: 'Psychiatry', slug: 'psychiatry', keywords: ['psychiatr', 'mental'] },
  { id: 'paediatrics', name: 'Paediatrics', slug: 'pediatrics', keywords: ['pediatr', 'paediatr', 'child'] },
  { id: 'pulmonology', name: 'Pulmonology', slug: 'pulmonology', keywords: ['pulmon', 'lung', 'chest'] },
  { id: 'endocrinology', name: 'Endocrinology', slug: 'endocrinology', keywords: ['endocrin', 'thyroid', 'hormone'] },
  { id: 'nephrology', name: 'Nephrology', slug: 'nephrology', keywords: ['nephro', 'kidney'] },
  { id: 'neurosurgery', name: 'Neurosurgery', slug: 'neurosurgery', keywords: ['neurosurg', 'spine'] },
  { id: 'rheumatology', name: 'Rheumatology', slug: 'rheumatology', keywords: ['rheumat', 'arthritis'] },
  { id: 'ophthalmology', name: 'Ophthalmology', slug: 'ophthalmology', keywords: ['ophthalm', 'eye'] },
  { id: 'surgical-gastro', name: 'Surgical Gastroenterology', slug: 'surgical-gastroenterology', keywords: ['surgical gastro'] },
  { id: 'infectious-disease', name: 'Infectious Disease', slug: 'infectious-disease', keywords: ['infect', 'fever'] },
  { id: 'general-laparoscopic', name: 'General & Laparoscopic', slug: 'general-surgery', keywords: ['laparoscop', 'surgery'] },
  { id: 'psychology', name: 'Psychology', slug: 'psychology', keywords: ['psycholog', 'counsel'] },
  { id: 'medical-oncology', name: 'Medical Oncology', slug: 'oncology', keywords: ['oncolog', 'cancer'] },
  { id: 'diabetology', name: 'Diabetology', slug: 'diabetology', keywords: ['diabet', 'sugar'] },
  { id: 'dentist', name: 'Dentist', slug: 'dentistry', keywords: ['dent', 'tooth', 'teeth'] },
];

export const SpecialtyIcon: React.FC<{ id: string }> = ({ id }) => {
  const ink = '#3c434a';
  const orange = '#ef984a';
  const peach = '#f7be86';
  const peachSoft = '#fcede0';
  const s = {
    width: 42,
    height: 42,
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke: ink,
    strokeWidth: 1.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };

  switch (id) {
    case 'general-physician':
      return (
        <svg {...s}>
          <rect x="17" y="6" width="14" height="6" rx="1.5" fill="#e9edf0" />
          <path d="M24 7.5v3M22.5 9h3" stroke={ink} strokeWidth="1.4" />
          <path d="M18 12v4.5a6 6 0 0 0 12 0V12" fill={peachSoft} />
          <path d="M21.8 15.5h.01M26.2 15.5h.01" strokeWidth="1.8" />
          <path d="M22 18.8c1.2 1 2.8 1 4 0" strokeWidth="1.3" />
          <path d="M10 42c0-7.5 6-13.5 14-13.5s14 6 14 13.5" fill="#e9edf0" />
          <path d="M19 29l5 6.5L29 29" fill="#ffffff" />
          <path d="M24 35.5V42" strokeWidth="1.4" />
          <path d="M17.5 29v5a3.5 3.5 0 0 0 3.5 3.5" stroke={ink} strokeWidth="1.5" />
          <circle cx="21" cy="38.5" r="2" fill={orange} stroke={ink} strokeWidth="1.2" />
          <path d="M30.5 29v6" stroke={ink} strokeWidth="1.5" />
          <circle cx="30.5" cy="36.8" r="1.8" fill={orange} stroke={ink} strokeWidth="1.2" />
        </svg>
      );
    case 'dermatology':
      return (
        <svg {...s}>
          <path d="M15 36c-3-4-4-9-2-16 2-7 6-11 12-11s10 5 11 12c1 7-1 12-4 15" fill="#f3f4f6" />
          <path d="M17 22c0-5 3.2-9 7.5-9s7.5 4 7.5 9c0 5.5-3.4 10-7.5 10S17 27.5 17 22z" fill="#ffffff" />
          <path d="M21 21c.8-.8 1.8-.8 2.6 0M26 21c.8-.8 1.8-.8 2.6 0" strokeWidth="1.4" />
          <path d="M23 26.5c1 .8 2.5.8 3.5 0" strokeWidth="1.3" />
          <path d="M17 37c2.5-2 5-3 7.5-3s5 1 7.5 3" strokeWidth="1.5" />
          <path d="M31 14l1 2.2 2.2.8-2.2.8-1 2.2-1-2.2-2.2-.8 2.2-.8 1-2.2z" fill={orange} stroke="none" />
          <path d="M14 25l.8 1.6 1.6.6-1.6.6-.8 1.6-.8-1.6-1.6-.6 1.6-.6.8-1.6z" fill={orange} stroke="none" />
          <circle cx="29" cy="27" r="1.4" fill={peach} stroke="none" />
        </svg>
      );
    case 'obstetrics-gynaecology':
      return (
        <svg {...s}>
          <path d="M21 41V29h6v12" fill={peachSoft} />
          <path d="M16 14c0 8.5 3.4 15.5 8 15.5S32 22.5 32 14c0-2-1.5-2.5-8-2.5S16 12 16 14z" fill={peach} />
          <path d="M16 15c-5-4-10-2.5-10 1.5 0 2.8 2.5 4.2 5 3" />
          <path d="M32 15c5-4 10-2.5 10 1.5 0 2.8-2.5 4.2-5 3" />
          <ellipse cx="10.5" cy="22" rx="3.3" ry="2.2" fill="#f3f4f6" />
          <ellipse cx="37.5" cy="22" rx="3.3" ry="2.2" fill="#f3f4f6" />
          <path d="M21 28c1.8 1.2 4.2 1.2 6 0" stroke={orange} strokeWidth="1.5" />
          <circle cx="24" cy="19.5" r="2.2" fill="#ffffff" stroke={ink} strokeWidth="1.3" />
        </svg>
      );
    case 'orthopaedics':
      return (
        <svg {...s}>
          <path d="M19 7h10v9c0 3-2 4.5-5 4.5S19 19 19 16V7z" fill="#e9edf0" />
          <path d="M19 41h10v-9c0-3-2-4.5-5-4.5s-5 1.5-5 4.5v9z" fill="#e9edf0" />
          <path d="M18.5 22.5c2.2 1 8.8 1 11 0" stroke={orange} strokeWidth="1.8" />
          <path d="M18.5 25.5c2.2-1 8.8-1 11 0" stroke={orange} strokeWidth="1.8" />
          <path d="M11 21l3 1.5M10.5 24h3.5M11 27l3-1.5" stroke={orange} strokeWidth="1.6" />
          <path d="M37 21l-3 1.5M37.5 24H34M37 27l-3-1.5" stroke={orange} strokeWidth="1.6" />
        </svg>
      );
    case 'ent':
      return (
        <svg {...s} stroke="none">
          <path d="M9 42c0-7.5 6.5-13 15-13s15 5.5 15 13H9z" fill="#526f7f" />
          <path d="M19 29l5 9 5-9h-10z" fill="#dce6eb" />
          <path d="M24 38l-3-9h6l-3 9z" fill="#708f9f" />
          <rect x="20.5" y="24.5" width="7" height="6" rx="2" fill="#ecc4a8" />
          <circle cx="15.5" cy="18.5" r="2.5" fill="#ecc4a8" />
          <circle cx="32.5" cy="18.5" r="2.5" fill="#ecc4a8" />
          <rect x="16" y="11" width="16" height="16.5" rx="7.5" fill="#f5d4bc" />
          <path d="M15.5 14c0-5 3.8-8 8.5-8s8.5 3 8.5 8v1.5h-17V14z" fill="#466879" />
          <rect x="15" y="13.5" width="18" height="2.4" rx="1.2" fill="#64889a" />
          <circle cx="20.8" cy="19.5" r="1.2" fill="#2c3a44" />
          <circle cx="27.2" cy="19.5" r="1.2" fill="#2c3a44" />
          <path d="M21.5 23.2c1.4 1.1 3.6 1.1 5 0" stroke="#9e6d53" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'neurology':
      return (
        <svg {...s} stroke="none">
          <path d="M23.5 9c-4 0-6.5 2.5-7 5-3 .6-5.5 3-5.5 6.2 0 1.8.8 3.4 2 4.5-.8 1.2-1 2.8-.5 4.3.7 2.4 2.7 4 5 4.4.6 3 3 5.6 6 5.6V9z" fill="#ea8193" />
          <path d="M24.5 9c4 0 6.5 2.5 7 5 3 .6 5.5 3 5.5 6.2 0 1.8-.8 3.4-2 4.5.8 1.2 1 2.8.5 4.3-.7 2.4-2.7 4-5 4.4-.6 3-3 5.6-6 5.6V9z" fill="#f195a4" />
          <path d="M24 9.5v29.5" stroke="#c8576d" strokeWidth="1.5" fill="none" />
          <path d="M19 15c-1.5 1.5-1.5 3.5 0 5M16 21c2 0 3.5 1.5 3.5 3.5M18 28c-2 .8-2.5 3-.8 4.4" stroke="#c8576d" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <path d="M29 15c1.5 1.5 1.5 3.5 0 5M32 21c-2 0-3.5 1.5-3.5 3.5M30 28c2 .8 2.5 3 .8 4.4" stroke="#c8576d" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'cardiology':
      return (
        <svg {...s}>
          <path d="M24 39S9 29.5 9 18c0-5 3.8-8.5 8.5-8.5 2.8 0 5 1.4 6.5 3.6 1.5-2.2 3.7-3.6 6.5-3.6 4.7 0 8.5 3.5 8.5 8.5 0 11.5-15 21-15 21z" fill="#f3f4f6" />
          <path d="M6 23h9.5l2.5-6 3.5 12 3-8 2.2 2H42" stroke={ink} strokeWidth="1.9" />
          <circle cx="24" cy="23" r="1.4" fill={orange} stroke="none" />
        </svg>
      );
    case 'urology':
      return (
        <svg {...s}>
          <path d="M16 10c-5 0-8 4.5-6.5 10s5 6.5 6.5 2.5c1-2.5 1-6.5 0-12.5z" fill={peach} />
          <path d="M32 10c5 0 8 4.5 6.5 10s-5 6.5-6.5 2.5c-1-2.5-1-6.5 0-12.5z" fill={peach} />
          <path d="M16.5 19c3 4 4.5 9 4.5 14M31.5 19c-3 4-4.5 9-4.5 14" stroke={ink} strokeWidth="1.6" />
          <ellipse cx="24" cy="34.5" rx="6" ry="3.8" fill={peachSoft} />
          <path d="M24 38.3v3.2" stroke={ink} strokeWidth="1.7" />
        </svg>
      );
    case 'gastroenterology':
      return (
        <svg {...s}>
          <path d="M20 7v10c0 3-6 4.5-6 12 0 6.5 5 11 11.5 11 8 0 13.5-5.5 13.5-14 0-6.8-4.5-10-10-10-2.5 0-3-2-3-4V7" fill="#f3f4f6" />
          <path d="M14.5 29.5c3-2 7 1.5 11.5 0s9 1.5 12-1c-1 7.2-5.5 11.5-12.5 11.5-6.2 0-10.6-4.2-11-10.5z" fill={orange} stroke="none" />
          <path d="M14.5 29.5c3-2 7 1.5 11.5 0s9 1.5 12-1" stroke={ink} strokeWidth="1.4" />
          <circle cx="22" cy="34.5" r="1.4" fill="#fff" stroke="none" />
          <circle cx="28" cy="32.5" r="1.1" fill="#fff" stroke="none" />
          <circle cx="31.5" cy="35.5" r="1.3" fill="#fff" stroke="none" />
        </svg>
      );
    case 'psychiatry':
      return (
        <svg {...s}>
          <path d="M18 41v-5.5c-4.5-2.5-6.5-6.5-6.5-11.5a12.5 12.5 0 0 1 25 0c0 4.2-1.8 7.5-4.5 10l-1.5 7" fill="#f3f4f6" />
          <path d="M15.5 20.5a9.2 7 0 0 1 17 0" fill={peach} stroke="none" />
          <ellipse cx="24" cy="18.5" rx="13.5" ry="4" transform="rotate(-12 24 18.5)" stroke={ink} strokeWidth="1.5" />
          <path d="M21 15.5l2 2.5 4-4" stroke={orange} strokeWidth="1.6" />
        </svg>
      );
    case 'paediatrics':
      return (
        <svg {...s} stroke="none">
          <path d="M10 34c-2-5 1-11 7-15l9-6c6-3 12 0 13 6 1 5-2 10-7 13l-11 7c-4.5 2.8-9.3 0-11-5z" fill="#59afd1" />
          <path d="M12 31l15-10 4 6-15 10c-3 1-5-3-4-6z" fill="#7fc6e2" />
          <circle cx="29.5" cy="17.5" r="7.5" fill="#f6d2b5" />
          <path d="M23.5 13c2-3.5 8.5-4.5 12-1 1 1 1.5 2.5 1.5 4l-6.5-3.5L23.5 13z" fill="#4396b8" />
          <path d="M26.5 17.5c.6-.6 1.6-.6 2.2 0M30.8 17.5c.6-.6 1.6-.6 2.2 0" stroke="#7c523b" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M28.2 21.2c.8.7 2 .7 2.8 0" stroke="#c86b59" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <circle cx="25.8" cy="19.8" r="1.1" fill="#f0a8a0" opacity="0.7" />
          <circle cx="33.4" cy="19.8" r="1.1" fill="#f0a8a0" opacity="0.7" />
        </svg>
      );
    case 'pulmonology':
      return (
        <svg {...s}>
          <circle cx="20" cy="11.5" r="4.5" fill="#e9edf0" />
          <path d="M12 41V25c0-5 3.5-8 8-8s8.5 3.5 9.5 8.5L32 41" fill="#f3f4f6" />
          <circle cx="22.5" cy="27.5" r="5" fill={peach} stroke={orange} strokeWidth="1.5" />
          <circle cx="22.5" cy="27.5" r="2.2" fill={orange} stroke="none" />
          <path d="M29.5 26c-2 .5-4 1-6.5 1.5" stroke={ink} strokeWidth="1.8" />
        </svg>
      );
    case 'endocrinology':
      return (
        <svg {...s}>
          <path d="M21 8v32M27 8v32" stroke={ink} strokeWidth="1.5" />
          <path d="M21 12h6M21 16h6M21 32h6M21 36h6" strokeWidth="1.2" opacity="0.6" />
          <path d="M24 22c-5-7-13-4-13 4s6 10 13 4" fill={peachSoft} />
          <path d="M24 22c5-7 13-4 13 4s-6 10-13 4" fill={peachSoft} />
          <circle cx="16.5" cy="26" r="1.6" fill={orange} stroke="none" />
          <circle cx="31.5" cy="26" r="1.6" fill={orange} stroke="none" />
          <circle cx="19" cy="22.5" r="1" fill={orange} stroke="none" />
          <circle cx="29" cy="22.5" r="1" fill={orange} stroke="none" />
        </svg>
      );
    case 'nephrology':
      return (
        <svg {...s}>
          <path d="M16.5 10c-5.5 0-8.5 5-7 11.5S15 29 17 24c1-2.5.5-5.5.5-9 0-3 1-5-1-5z" fill="#f3f4f6" />
          <path d="M31.5 10c5.5 0 8.5 5 7 11.5S33 29 31 24c-1-2.5-.5-5.5-.5-9 0-3-1-5 1-5z" fill="#f3f4f6" />
          <path d="M10.5 22c2 3.5 5.2 4 6.5 1" fill={peach} stroke="none" />
          <path d="M37.5 22c-2 3.5-5.2 4-6.5 1" fill={peach} stroke="none" />
          <path d="M17.5 21h13M24 12v29" stroke={ink} strokeWidth="1.6" />
          <path d="M18 16c2 2 4 2.5 6 2.5s4-.5 6-2.5" stroke={orange} strokeWidth="1.4" />
        </svg>
      );
    case 'neurosurgery':
      return (
        <svg {...s}>
          <path d="M22 10c-6 0-11 4.5-11 10.5 0 3.8 1.8 6.5 4.2 8 1.2 4.5 4.2 7.5 9.8 7.5 4.5 0 7-3 8.5-6.5 3.5-.8 5.5-4 5.5-8 0-6.5-5.5-11.5-17-11.5z" fill="#f3f4f6" />
          <path d="M16 20c2-2 5-2 7 0M20 26c3-1.5 5.5 0 7 2" strokeWidth="1.4" />
          <path d="M39 10l-9.5 9.5" stroke={ink} strokeWidth="2.2" />
          <path d="M29.5 19.5l-3.5 3.5c2 .2 3.8-.5 5-2l-1.5-1.5z" fill={peach} stroke={ink} strokeWidth="1.3" />
          <circle cx="24" cy="24" r="1.5" fill={orange} stroke="none" />
        </svg>
      );
    case 'rheumatology':
      return (
        <svg {...s}>
          <path d="M18 7h10v9c0 3-2 4.5-5 4.5S18 19 18 16V7z" fill="#e9edf0" />
          <path d="M18 41h10v-9c0-3-2-4.5-5-4.5s-5 1.5-5 4.5v9z" fill="#e9edf0" />
          <circle cx="23" cy="24" r="2.8" fill={orange} stroke={ink} strokeWidth="1.2" />
          <path d="M31.5 19l4-2.5M32.5 24H37M31.5 29l4 2.5" stroke={ink} strokeWidth="1.6" />
        </svg>
      );
    case 'ophthalmology':
      return (
        <svg {...s}>
          <path d="M6 22s7-10 17-10 17 10 17 10-7 10-17 10S6 22 6 22z" fill="#f3f4f6" />
          <circle cx="23" cy="22" r="5.5" fill="#e9edf0" />
          <circle cx="23" cy="22" r="2.4" fill={ink} stroke="none" />
          <path d="M11 14l-1.5-3M17 11l-.5-3M23 10V7M29 11l.5-3" strokeWidth="1.3" />
          <circle cx="32" cy="29.5" r="5.5" fill={peachSoft} stroke={ink} strokeWidth="1.6" />
          <path d="M36 33.5l5 5" stroke={ink} strokeWidth="2.2" />
        </svg>
      );
    case 'surgical-gastro':
      return (
        <svg {...s}>
          <path d="M18 9v8c0 3-6 4.5-6 12 0 6.5 5 11 11.5 11 7.5 0 12.5-5 12.5-13 0-6-3.5-9-8.5-9" fill="#f3f4f6" />
          <path d="M12.5 29.5c3-2 7 1.5 11.5 0s8.5 1.2 11.5-1c-1 7-5.5 11.5-12 11.5-6 0-10.5-4.2-11-10.5z" fill={orange} stroke="none" />
          <path d="M12.5 29.5c3-2 7 1.5 11.5 0s8.5 1.2 11.5-1" stroke={ink} strokeWidth="1.4" />
          <path d="M40 8l-9 9" stroke={ink} strokeWidth="2.1" />
          <path d="M31 17l-3.5 3.5c2 .2 3.8-.5 5-2L31 17z" fill={peach} stroke={ink} strokeWidth="1.3" />
          <circle cx="20" cy="34.5" r="1.2" fill="#fff" stroke="none" />
          <circle cx="27" cy="33" r="1.1" fill="#fff" stroke="none" />
        </svg>
      );
    case 'infectious-disease':
      return (
        <svg {...s}>
          <path d="M16 26V13a2 2 0 0 1 4 0v9M20 22V10a2 2 0 0 1 4 0v12M24 22V12a2 2 0 0 1 4 0v10M28 24v-7a2 2 0 0 1 4 0v13c0 6-4.2 11-10 11s-9.5-4-9.5-10v-7a2 2 0 0 1 3.5-1.4" fill="#f3f4f6" />
          <circle cx="22.5" cy="30.5" r="6.2" fill={peachSoft} stroke={orange} strokeWidth="1.5" />
          <circle cx="20.5" cy="29" r="1.2" fill={orange} stroke="none" />
          <circle cx="24.5" cy="30" r="1.1" fill={orange} stroke="none" />
          <circle cx="22" cy="33" r="1.2" fill={orange} stroke="none" />
        </svg>
      );
    case 'general-laparoscopic':
      return (
        <svg {...s}>
          <path d="M15 8v21c0 3 2 6 2 12M33 8v21c0 3-2 6-2 12" stroke={ink} strokeWidth="1.75" />
          <rect x="15.5" y="29" width="17" height="6.5" rx="2" fill={peach} stroke={ink} strokeWidth="1.4" />
          <circle cx="24" cy="22" r="1.6" fill={ink} stroke="none" />
          <path d="M39 10L26.5 22.5" stroke={ink} strokeWidth="2" />
          <circle cx="25.5" cy="23.5" r="1.6" fill={orange} stroke="none" />
        </svg>
      );
    case 'psychology':
      return (
        <svg {...s}>
          <path d="M16 21c0-7.5 3.5-12 8-12s8 4.5 8 12v4H16v-4z" fill="#e9edf0" />
          <circle cx="24" cy="17.5" r="5.5" fill="#ffffff" />
          <path d="M11 41c0-7 5.5-12 13-12s13 5 13 12" fill="#f3f4f6" />
          <path d="M19.5 29.5L24 36l4.5-6.5" fill="#ffffff" />
          <path d="M29.5 35.5c0 2 1.2 3 2.5 3s2.5-1 2.5-3M32 34.5v5.5" stroke={orange} strokeWidth="1.5" />
        </svg>
      );
    case 'medical-oncology':
      return (
        <svg {...s}>
          <path d="M19 30c3.5-6 9.5-12 9.5-16.5a4.5 4.5 0 0 0-9 0C19.5 18 25.5 24 29 30" stroke={ink} strokeWidth="2.1" fill={peachSoft} />
          <path d="M24 14v.01" stroke={orange} strokeWidth="2.4" />
          <path d="M10 35h19c2.5 0 4.5 1.2 4.5 3 0 1.8-2 3-4.5 3H12a2 2 0 0 1-2-2v-4z" fill="#e9edf0" />
          <path d="M10 31v10" strokeWidth="1.9" />
        </svg>
      );
    case 'diabetology':
      return (
        <svg {...s}>
          <rect x="24" y="8" width="14" height="22" rx="4" fill="#e9edf0" />
          <rect x="27" y="12" width="8" height="7" rx="1.5" fill="#ffffff" stroke={ink} strokeWidth="1.3" />
          <path d="M31 30v7" stroke={ink} strokeWidth="1.6" />
          <circle cx="31" cy="24.5" r="1.4" fill={orange} stroke="none" />
          <path d="M10 40h10a3 3 0 0 0 3-3v-4a2.5 2.5 0 0 0-2.5-2.5H17v-9a2.5 2.5 0 0 0-5 0v18.5z" fill="#f3f4f6" />
          <path d="M14.5 13c0 0 2.5 3.3 2.5 5a2.5 2.5 0 0 1-5 0c0-1.7 2.5-5 2.5-5z" fill={orange} stroke="none" />
        </svg>
      );
    case 'dentist':
    default:
      return (
        <svg {...s}>
          <path d="M14 21c0-5 3.5-8 7.5-6.5 1 .4 1.5.4 2.5 0 4-1.5 7.5 1.5 7.5 6.5 0 7-2.2 12-3.5 18.5-.4 1.8-3 1.8-3.6 0l-1.4-6.5-1.4 6.5c-.6 1.8-3.2 1.8-3.6 0C16.2 33 14 28 14 21z" fill="#f3f4f6" />
          <path d="M39 9l-9 9" stroke={ink} strokeWidth="2.1" />
          <path d="M30 18l-4 1.5" stroke={ink} strokeWidth="1.5" />
          <circle cx="24.5" cy="19.8" r="1.6" fill={orange} stroke="none" />
          <path d="M11 14l2.5 2M10 19h2.5" stroke={orange} strokeWidth="1.5" />
        </svg>
      );
  }
};
