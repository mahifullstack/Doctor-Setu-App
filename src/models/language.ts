export type Language = 'en' | 'hi' | 'gu';

export interface Translations {
  nav: {
    home: string;
    doctorBooking: string;
    labBooking: string;
    bookAppointment: string;
    loginSignUp: string;
    opens247: string;
    phone: string;
  };
  hero: {
    badge: string;
    titleLine1Part1: string;
    titleLine1Part2: string;
    titleLine2: string;
    titleLine3: string;
    subtitle: string;
    ctaPrimary: string;
    ctaPhone: string;
    socialProof: string;
    cardDoc1Tag: string;
    cardDoc2Tag: string;
    cardLiveTag: string;
    cardLabTag: string;
  };
  specialities: {
    badge: string;
    title: string;
    subtitle: string;
    verifiedDoctorsText: string;
  };
  doctorsSection: {
    badge: string;
    title: string;
    subtitle: string;
    experienceText: string;
    ratingText: string;
    availableSlot: string;
    feeLabel: string;
    bookBtn: string;
  };
  howItWorks: {
    badge: string;
    title: string;
    subtitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
  };
  emergency: {
    badge: string;
    title: string;
    subtitle: string;
    callBtn: string;
    callNumber: string;
    viewDoctorsBtn: string;
    labCardTitle: string;
    labCardDesc: string;
    labCardBtn: string;
    activeDoctorsTag: string;
    pickupTimeTag: string;
    ambulanceAssistTag: string;
  };
  bookingModal: {
    title: string;
    doctorPrefix: string;
    patientNameLabel: string;
    patientNamePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    dateLabel: string;
    timeSlotLabel: string;
    slots: {
      morning: string;
      afternoon: string;
      evening: string;
    };
    confirmBtn: string;
    successMessage: string;
    closeBtn: string;
  };
  footer: {
    desc: string;
    quickLinksTitle: string;
    servicesTitle: string;
    contactTitle: string;
    copyright: string;
    terms: string;
    privacy: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    nav: {
      home: 'Home',
      doctorBooking: 'Doctor Booking',
      labBooking: 'Lab & Test Booking',
      bookAppointment: 'Book Appointment',
      loginSignUp: 'Login / Sign Up',
      opens247: 'OPENS 24/7',
      phone: '(1800) 200-SETU',
    },
    hero: {
      badge: '24/7 TELEMEDICINE • VERIFIED DOCTORS • HOME LAB TESTS',
      titleLine1Part1: 'Top',
      titleLine1Part2: 'doctors.',
      titleLine2: 'Zero',
      titleLine3: 'guesswork.',
      subtitle:
        'Transparent consultation fees, verified specialist doctors, instant same-day bookings, and doorstep lab tests you can actually trust.',
      ctaPrimary: 'Book an appointment',
      ctaPhone: '(1800) 200-SETU',
      socialProof: '★ 4.9/5 from 18,500+ patient reviews & verified hospital partners',
      cardDoc1Tag: 'DR. ROHAN • CARDIOLOGY',
      cardDoc2Tag: 'DR. ANJALI • PEDIATRICS',
      cardLiveTag: 'LIVE TELE-CONSULT • 1080P HD',
      cardLabTag: 'HOME LAB SAMPLE • 30 MIN PICKUP',
    },
    specialities: {
      badge: 'Medical Specialties',
      title: 'Expert Care by Department',
      subtitle: 'Choose verified specialist doctors across top healthcare domains',
      verifiedDoctorsText: 'Verified Doctors →',
    },
    doctorsSection: {
      badge: 'Top Specialists',
      title: 'Highly Rated Doctors',
      subtitle: 'Schedule in-clinic visits or online video consultations with proven specialists',
      experienceText: 'Experience',
      ratingText: 'Rating',
      availableSlot: 'Available Slot:',
      feeLabel: 'Consultation Fee',
      bookBtn: 'Book Now',
    },
    howItWorks: {
      badge: 'Simple Process',
      title: 'How Doctor Setu Works',
      subtitle: 'Get top quality healthcare in 3 easy steps without any waiting lines',
      step1Title: 'Find Your Specialist',
      step1Desc: 'Search top verified doctors by specialty, symptoms, city, or hospital.',
      step2Title: 'Choose Slot & Date',
      step2Desc: 'Pick a convenient time slot and book your instant appointment online.',
      step3Title: 'Consult & Get Care',
      step3Desc: 'Visit the clinic or connect via secure 1080p HD video consultation.',
    },
    emergency: {
      badge: '24/7 RAPID HEALTHCARE & DIAGNOSTIC HELPLINE',
      title: 'Need Urgent Medical Consultation or Doorstep Lab Tests?',
      subtitle:
        'Doctor Setu 24x7 medical helpline connects you with certified on-duty medical specialists and verified 30-min doorstep pathology test pickup.',
      callBtn: 'Call Doctor Helpline',
      callNumber: '(1800) 200-SETU',
      viewDoctorsBtn: 'Browse Specialists',
      labCardTitle: 'Doorstep Lab Sample Pickup',
      labCardDesc: 'Certified NABL phlebotomist collects blood & pathology samples at your home within 30 minutes. Digital report delivered via WhatsApp.',
      labCardBtn: 'Schedule Doorstep Lab Test',
      activeDoctorsTag: '42+ Doctors Online Now',
      pickupTimeTag: '30-Min Fast Home Pickup',
      ambulanceAssistTag: '100% NABL Accredited Network',
    },
    bookingModal: {
      title: 'Book an Appointment',
      doctorPrefix: 'Doctor:',
      patientNameLabel: 'Patient Full Name *',
      patientNamePlaceholder: 'e.g. Rahul Patel',
      phoneLabel: 'Mobile Number *',
      phonePlaceholder: '10-digit mobile number',
      dateLabel: 'Preferred Date *',
      timeSlotLabel: 'Preferred Time Slot *',
      slots: {
        morning: 'Morning: 10:00 AM - 01:00 PM',
        afternoon: 'Afternoon: 02:00 PM - 05:00 PM',
        evening: 'Evening: 05:00 PM - 08:30 PM',
      },
      confirmBtn: 'Confirm & Book Appointment',
      successMessage: 'Your appointment has been successfully scheduled.',
      closeBtn: 'Close Window',
    },
    footer: {
      desc: 'Doctor Setu is India’s trusted bridge connecting patients with verified specialists, instant clinic bookings, 24/7 video consultations, and doorstep lab tests.',
      quickLinksTitle: 'Quick Links',
      servicesTitle: 'Specialties',
      contactTitle: 'Support & Contact',
      copyright: 'All Rights Reserved. Doctor Setu Health Systems.',
      terms: 'Terms of Service',
      privacy: 'Privacy Policy',
    },
  },
  hi: {
    nav: {
      home: 'होम',
      doctorBooking: 'डॉक्टर बुकिंग',
      labBooking: 'लैब / टेस्ट बुकिंग',
      bookAppointment: 'अपॉइंटमेंट बुक करें',
      loginSignUp: 'लॉगिन / साइन अप',
      opens247: '24/7 सेवा उपलब्ध',
      phone: '(1800) 200-SETU',
    },
    hero: {
      badge: '24/7 टेलीमेडिसिन • सत्यापित डॉक्टर • होम लैब टेस्ट',
      titleLine1Part1: 'सच्ची',
      titleLine1Part2: 'देखभाल.',
      titleLine2: 'बिना किसी',
      titleLine3: 'परेशानी के.',
      subtitle:
        'पारदर्शी फीस, विशेषज्ञ एवं प्रमाणित डॉक्टर, तुरंत अपॉइंटमेंट और घर बैठे भरोसेमंद लैब टेस्ट की सुविधा।',
      ctaPrimary: 'अपॉइंटमेंट बुक करें',
      ctaPhone: '(1800) 200-SETU',
      socialProof: '★ 4.9/5 रेटिंग (18,500+ संतुष्ट मरीज और हॉस्पिटल पार्टनर्स)',
      cardDoc1Tag: 'डॉ. रोहन • कार्डियोलॉजिस्ट',
      cardDoc2Tag: 'डॉ. अंजलि • बालरोग विशेषज्ञ',
      cardLiveTag: 'लाइव टेली-परामर्श • 1080P HD',
      cardLabTag: 'होम लैब सैंपल • 30 मिनट में पिकअप',
    },
    specialities: {
      badge: 'तबीबी विभाग',
      title: 'विशेषज्ञ चिकित्सा विभाग',
      subtitle: 'अपनी स्वास्थ्य संबंधी आवश्यकतानुसार सही विशेषज्ञ डॉक्टर चुनें',
      verifiedDoctorsText: 'सत्यापित डॉक्टर →',
    },
    doctorsSection: {
      badge: 'शीर्ष विशेषज्ञ',
      title: 'सर्वोच्च रेटिंग वाले डॉक्टर',
      subtitle: 'अनुभवी और प्रमाणित डॉक्टरों के साथ ऑनलाइन या क्लिनिक परामर्श बुक करें',
      experienceText: 'अनुभव',
      ratingText: 'रेटिंग',
      availableSlot: 'उपलब्ध समय:',
      feeLabel: 'परामर्श शुल्क',
      bookBtn: 'बुक करें',
    },
    howItWorks: {
      badge: 'सरल प्रक्रिया',
      title: 'Doctor Setu कैसे काम करता है?',
      subtitle: 'मात्र 3 सरल चरणों में बिना किसी कतार के बेहतरीन चिकित्सा सेवा प्राप्त करें',
      step1Title: 'डॉक्टर खोजें',
      step1Desc: 'अपने शहर, बीमारी या विशेष विभाग के अनुसार प्रमाणित डॉक्टर चुनें।',
      step2Title: 'समय व स्लॉट चुनें',
      step2Desc: 'अपनी सुविधानुसार समय चुनें और एक क्लिक में अपॉइंटमेंट बुक करें।',
      step3Title: 'सटीक उपचार पाएं',
      step3Desc: 'क्लिनिक पर जाएं या घर बैठे सुरक्षित वीडियो परामर्श और प्रिस्क्रिप्शन प्राप्त करें।',
    },
    emergency: {
      badge: '24/7 त्वरित चिकित्सा व डायग्नोस्टिक हेल्पलाइन',
      title: 'त्वरित डॉक्टर परामर्श या होम लैब टेस्ट की आवश्यकता है?',
      subtitle:
        'Doctor Setu की 24x7 हेल्पलाइन और ऑन-ड्यूटी विशेषज्ञ डॉक्टर हमेशा तत्पर हैं। 30 मिनट में घर बैठे प्रमाणित लैब सैंपल कलेक्शन उपलब्ध।',
      callBtn: 'हेल्पलाइन कॉल करें',
      callNumber: '(1800) 200-SETU',
      viewDoctorsBtn: 'विशेषज्ञ डॉक्टर देखें',
      labCardTitle: 'घर बैठे लैब सैंपल पिकअप',
      labCardDesc: 'प्रमाणित फ्लेबोटोमिस्ट 30 मिनट में आपके घर आकर सैंपल एकत्र करेंगे। डिजिटल रिपोर्ट सीधे व्हाट्सएप पर उपलब्ध।',
      labCardBtn: 'होम लैब टेस्ट बुक करें',
      activeDoctorsTag: '42+ डॉक्टर अभी ऑनलाइन',
      pickupTimeTag: '30 मिनट में सैंपल पिकअप',
      ambulanceAssistTag: '100% NABL प्रमाणित लैब नेटवर्क',
    },
    bookingModal: {
      title: 'अपॉइंटमेंट बुक करें',
      doctorPrefix: 'डॉक्टर:',
      patientNameLabel: 'मरीज का पूरा नाम *',
      patientNamePlaceholder: 'उदा. राहुल शर्मा',
      phoneLabel: 'मोबाइल नंबर *',
      phonePlaceholder: '10 अंकों का मोबाइल नंबर',
      dateLabel: 'पसंदीदा तारीख *',
      timeSlotLabel: 'समय स्लॉट *',
      slots: {
        morning: 'सुबह: 10:00 - 01:00',
        afternoon: 'दोपहर: 02:00 - 05:00',
        evening: 'शाम: 05:00 - 08:30',
      },
      confirmBtn: 'कन्फर्म करें और स्लॉट बुक करें',
      successMessage: 'आपकी अपॉइंटमेंट सफलतापूर्वक दर्ज कर ली गई है।',
      closeBtn: 'बंद करें (Close)',
    },
    footer: {
      desc: 'Doctor Setu मरीजों और अनुभवी डॉक्टरों के बीच का विश्वसनीय सेतु है। आसान अपॉइंटमेंट बुकिंग, वीडियो परामर्श और होम लैब टेस्ट।',
      quickLinksTitle: 'त्वरित लिंक',
      servicesTitle: 'प्रमुख विभाग',
      contactTitle: 'सहायता एवं संपर्क',
      copyright: 'सर्वाधिकार सुरक्षित। Doctor Setu Health Systems.',
      terms: 'नियम एवं शर्तें',
      privacy: 'गोपनीयता नीति',
    },
  },
  gu: {
    nav: {
      home: 'હોમ',
      doctorBooking: 'ડૉક્ટર બુકિંગ',
      labBooking: 'લેબ & ટેસ્ટ બુકિંગ',
      bookAppointment: 'એપોઇન્ટમેન્ટ બુક કરો',
      loginSignUp: 'લોગિન / સાઇન અપ',
      opens247: '24/7 સેવા ઉપલબ્ધ',
      phone: '(1800) 200-SETU',
    },
    hero: {
      badge: '24/7 ટેલીમેડિસિન • પ્રમાણિત તબીબો • હોમ લેબ ટેસ્ટ',
      titleLine1Part1: 'શ્રેષ્ઠ',
      titleLine1Part2: 'તબીબો.',
      titleLine2: 'વિના કોઈ',
      titleLine3: 'મુંઝવણ.',
      subtitle:
        'પારદર્શક કન્સલ્ટેશન ફી, પ્રમાણિત નિષ્ણાત તબીબો, ત્વરિત એપોઇન્ટમેન્ટ અને ઘરે બેઠા વિશ્વસનીય લેબ ટેસ્ટની સુવિધા.',
      ctaPrimary: 'એપોઇન્ટમેન્ટ બુક કરો',
      ctaPhone: '(1800) 200-SETU',
      socialProof: '★ 4.9/5 રેટિંગ (18,500+ સંતુષ્ટ દર્દીઓ અને હૉસ્પિટલ પાર્ટનર્સ)',
      cardDoc1Tag: 'ડૉ. રોહન • કાર્ડિયોલોજી',
      cardDoc2Tag: 'ડૉ. અંજલિ • બાળરોગ નિષ્ણાત',
      cardLiveTag: 'લાઈવ વીડિયો પરામર્શ • 1080P HD',
      cardLabTag: 'હોમ લેબ સેમ્પલ • 30 મિનિટમાં પિકઅપ',
    },
    specialities: {
      badge: 'તબીબી વિભાગો',
      title: 'રોગ અનુસાર વિશેષ વિભાગો',
      subtitle: 'તમારી સ્વાસ્થ્ય સંબંધી જરૂરિયાત અનુસાર યોગ્ય નિષ્ણાત તબીબ પસંદ કરો',
      verifiedDoctorsText: 'પ્રમાણિત તબીબો →',
    },
    doctorsSection: {
      badge: 'ટોપ સ્પેશિયાલિસ્ટ્સ',
      title: 'સર્વોચ્ચ રેટિંગ ધરાવતા તબીબો',
      subtitle: 'અનુભવી તબીબો સાથે ઑનલાઇન વીડિયો કન્સલ્ટેશન અથવા ક્લિનિક મુલાકાત બુક કરો',
      experienceText: 'અનુભવ',
      ratingText: 'રેટિંગ',
      availableSlot: 'ઉપલબ્ધ સ્લોટ:',
      feeLabel: 'કન્સલ્ટેશન ફી',
      bookBtn: 'બુક કરો',
    },
    howItWorks: {
      badge: 'સરળ પદ્ધતિ',
      title: 'Doctor Setu કેવી રીતે કાર્ય કરે છે?',
      subtitle: 'માત્ર 3 સરળ પગલાંમાં કોઈપણ લાંબી કતાર વિના શ્રેષ્ઠ આરોગ્ય સેવા મેળવો',
      step1Title: 'તબીબ શોધો',
      step1Desc: 'તમારા શહેર, લક્ષણો અથવા રોગના વિભાગ અનુસાર પ્રમાણિત તબીબો શોધો.',
      step2Title: 'સ્લોટ અને તારીખ પસંદ કરો',
      step2Desc: 'તમારી અનુકૂળતા મુજબ સમય પસંદ કરો અને એક ક્લિકમાં એપોઇન્ટમેન્ટ બુક કરો.',
      step3Title: 'પરામર્શ મેળવો',
      step3Desc: 'ક્લિનિક પર જાઓ અથવા ઘરે બેઠા સુરક્ષિત 1080p HD વીડિયો કોલથી સારવાર મેળવો.',
    },
    emergency: {
      badge: '24/7 તબીબી સારવાર & લેબ ટેસ્ટ હેલ્પલાઇન',
      title: 'તાત્કાલિક ડૉક્ટર પરામર્શ કે હોમ લેબ ટેસ્ટની જરૂર છે?',
      subtitle:
        'Doctor Setu ની 24x7 હેલ્પલાઇન અને ઓન-ડ્યુટી નિષ્ણાત તબીબો તત્કાલ ઉપલબ્ધ છે. 30 મિનિટમાં ઘરે બેઠા સેમ્પલ કલેક્શન અને વિશ્વસનીય રિપોર્ટ મેળવો.',
      callBtn: 'હેલ્પલાઇન કૉલ કરો',
      callNumber: '(1800) 200-SETU',
      viewDoctorsBtn: 'નિષ્ણાત તબીબો જુઓ',
      labCardTitle: 'ઘરે બેઠા લેબ સેમ્પલ કલેક્શન',
      labCardDesc: '30 મિનિટમાં પ્રમાણિત ફ્લેબોટોમિસ્ટ દ્વારા ઘરબેઠા બ્લડ સેમ્પલ પિકઅપ અને WhatsApp પર ડિજિટલ રિપોર્ટ ઉપલબ્ધ.',
      labCardBtn: 'હોમ લેબ ટેસ્ટ બુક કરો',
      activeDoctorsTag: '42+ તબીબો અત્યારે ઓનલાઇન',
      pickupTimeTag: '30 મિનિટમાં સેમ્પલ પિકઅપ',
      ambulanceAssistTag: '100% NABL પ્રમાણિત લેબ નેટવર્ક',
    },
    bookingModal: {
      title: 'એપોઇન્ટમેન્ટ બુક કરો',
      doctorPrefix: 'તબીબ:',
      patientNameLabel: 'દર્દીનું પૂરું નામ *',
      patientNamePlaceholder: 'દા.ત. રમેશભાઈ પટેલ',
      phoneLabel: 'મોબાઈલ નંબર *',
      phonePlaceholder: '10 અંકનો મોબાઈલ નંબર',
      dateLabel: 'પસંદગીની તારીખ *',
      timeSlotLabel: 'સમય સ્લોટ *',
      slots: {
        morning: 'સવાર: 10:00 - 01:00',
        afternoon: 'બપોર: 02:00 - 05:00',
        evening: 'સાંજ: 05:00 - 08:30',
      },
      confirmBtn: 'કન્ફર્મ કરો અને સ્લોટ બુક કરો',
      successMessage: 'તમારી એપોઇન્ટમેન્ટ સફળતાપૂર્વક નોંધી લેવામાં આવી છે.',
      closeBtn: 'બરાબર છે (Close)',
    },
    footer: {
      desc: 'Doctor Setu એ દર્દીઓ અને અનુભવી તબીબો વચ્ચેનો વિશ્વસનીય સેતુ છે. સરળ એપોઇન્ટમેન્ટ બુકિંગ, વીડિયો પરામર્શ અને હોમ લેબ ટેસ્ટ.',
      quickLinksTitle: 'ત્વરિત લિંક્સ',
      servicesTitle: 'મુખ્ય વિભાગો',
      contactTitle: 'સહાયતા & સંપર્ક',
      copyright: 'સર્વાધિકાર સુરક્ષિત. Doctor Setu Health Systems.',
      terms: 'નિયમો અને શરતો',
      privacy: 'ગોપનીયતા નીતિ',
    },
  },
};
