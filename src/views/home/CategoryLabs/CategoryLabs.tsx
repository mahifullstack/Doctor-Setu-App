'use client';

import React, { useState, useMemo } from 'react';
import { Lab } from '@/models';
import { useLanguage } from '@/context/LanguageContext';
import styles from './CategoryLabs.module.css';

interface CategoryLabsProps {
  allLabs: Lab[];
  onBookLab?: (labName: string) => void;
}

export const CategoryLabs: React.FC<CategoryLabsProps> = ({ allLabs, onBookLab }) => {
  const { language } = useLanguage();

  // 1. Diagnostic test category dropdown selection
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // 2. Lab/Test text search query
  const [searchQuery, setSearchQuery] = useState<string>('');

  // 3. "Explore More Labs" toggle
  const [showAllLabs, setShowAllLabs] = useState<boolean>(false);

  // Diagnostic Categories for the Dropdown
  const labCategories = useMemo(
    () => [
      { id: 'cat-blood', slug: 'blood', nameEn: '🩸 Routine Blood & Pathology (CBC, ESR)', nameHi: '🩸 रूटीन ब्लड व पैथोलॉजी', nameGu: '🩸 રૂટિન બ્લડ & પેથોલોજી' },
      { id: 'cat-fullbody', slug: 'fullbody', nameEn: '🧬 Preventive Full Body Health Packages', nameHi: '🧬 सम्पूर्ण शरीर स्वास्थ्य पैकेज', nameGu: '🧬 સંપૂર્ણ શરીર હેલ્થ પેકેજ' },
      { id: 'cat-diabetes', slug: 'diabetes', nameEn: '🍬 Diabetes & HbA1c Monitoring', nameHi: '🍬 मधुमेह व HbA1c प्रोफाइल', nameGu: '🍬 ડાયાબિટીસ & HbA1c પ્રોફાઇલ' },
      { id: 'cat-lipid', slug: 'lipid', nameEn: '❤️ Cardiac Risk & Lipid (Cholesterol)', nameHi: '❤️ लिपिड प्रोफाइल व हृदय जांच', nameGu: '❤️ લિપિડ પ્રોફાઇલ & હાર્ટ ટેસ્ટ' },
      { id: 'cat-thyroid', slug: 'thyroid', nameEn: '🩺 Thyroid (T3, T4, TSH) & Hormones', nameHi: '🩺 थायरॉयड व हार्मोन पैनल', nameGu: '🩺 થાઇરોઇડ & હોર્મોન પેનલ' },
      { id: 'cat-vitamins', slug: 'vitamins', nameEn: '🦴 Vitamin D & B12 Vitality Screen', nameHi: '🦴 विटामिन D व B12 जांच', nameGu: '🦴 વિટામિન D & B12 ટેસ્ટ' },
    ],
    []
  );

  // Filter Labs based on search query and category
  const filteredLabs = useMemo(() => {
    return allLabs.filter((lab) => {
      // Filter by category
      if (selectedCategory !== 'all') {
        const matchesCat = lab.popularTests.some((t) => {
          const testName = t.name.toLowerCase();
          if (selectedCategory === 'blood') return testName.includes('cbc') || testName.includes('blood');
          if (selectedCategory === 'fullbody') return testName.includes('full body') || testName.includes('aarogyam') || testName.includes('package');
          if (selectedCategory === 'diabetes') return testName.includes('sugar') || testName.includes('hba1c');
          if (selectedCategory === 'lipid') return testName.includes('lipid') || testName.includes('cardiac');
          if (selectedCategory === 'thyroid') return testName.includes('thyroid');
          if (selectedCategory === 'vitamins') return testName.includes('vitamin');
          return true;
        });
        if (!matchesCat) return false;
      }

      // Filter by search text query
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchName = lab.name.toLowerCase().includes(q);
        const matchTagline = lab.tagline.toLowerCase().includes(q);
        const matchTests = lab.popularTests.some((t) => t.name.toLowerCase().includes(q));
        if (!matchName && !matchTagline && !matchTests) {
          return false;
        }
      }

      return true;
    });
  }, [allLabs, selectedCategory, searchQuery]);

  // Display exactly 4 labs (or all if expanded)
  const displayedLabs = showAllLabs ? filteredLabs : filteredLabs.slice(0, 4);

  const handleBookClick = (labName: string) => {
    if (onBookLab) {
      onBookLab(labName);
    } else {
      alert(`Booking initiated for ${labName}. Certified NABL phlebotomist will contact you for doorstep sample collection.`);
    }
  };

  return (
    <section className={styles.labsSection} id="lab-booking">
      <div className={styles.ambientHalo}></div>

      <div className="container">
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <div className={styles.sectionBadge}>
            <span>🧪</span>
            <span>
              {language === 'en'
                ? '100% NABL ACCREDITED LABS'
                : language === 'hi'
                ? '100% NABL प्रमाणित लैब्स'
                : '100% NABL પ્રમાણિત લેબ્સ'}
            </span>
          </div>

          <h2 className={styles.sectionTitle}>
            {language === 'en' ? (
              <>
                Verified Diagnostic <span>Labs & Tests</span>
              </>
            ) : language === 'hi' ? (
              <>
                सत्यापित <span>डायग्नोस्टिक लैब्स व टेस्ट</span>
              </>
            ) : (
              <>
                પ્રમાણિત <span>ડાયગ્નોસ્ટિક લેબ્સ અને ટેસ્ટ્સ</span>
              </>
            )}
          </h2>

          <p className={styles.sectionSubtitle}>
            {language === 'en'
              ? 'Certified NABL diagnostic pathology centers with 30-min doorstep sample pickup & digital reports on WhatsApp.'
              : language === 'hi'
              ? '30 मिनट में घर बैठे सैंपल कलेक्शन और व्हाट्सएप पर प्रमाणित डिजिटल रिपोर्ट प्राप्त करें।'
              : '30 મિનિટમાં ઘરબેઠા સેમ્પલ કલેક્શન અને WhatsApp પર સચોટ ડિજિટલ રિપોર્ટ મેળવો.'}
          </p>
        </div>

        {/* 1. Dedicated Lab Search Bar */}
        <div className={styles.labSearchWrapper}>
          {/* Left Lab Tag Badge */}
          <div className={styles.labBadgePill}>
            <span>🧪</span>
            <span>{language === 'en' ? 'Labs' : language === 'hi' ? 'लैब्स' : 'લેબ્સ'}</span>
            <span className={styles.labCountBadge}>{allLabs.length} NABL</span>
          </div>

          {/* Search Box with Diagnostic Category Dropdown */}
          <div className={styles.searchBoxInner}>
            <div className={styles.labCategoryDropdownWrap}>
              <select
                className={styles.labSelectDropdown}
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                aria-label="Select Diagnostic Category"
              >
                <option value="all">
                  {language === 'en'
                    ? '🔬 All Diagnostic Categories'
                    : language === 'hi'
                    ? '🔬 सभी लैब श्रेणियां'
                    : '🔬 બધી લેબ કેટેગરીઝ'}
                </option>
                {labCategories.map((cat) => (
                  <option key={cat.id} value={cat.slug}>
                    {language === 'en' ? cat.nameEn : language === 'hi' ? cat.nameHi : cat.nameGu}
                  </option>
                ))}
              </select>
              <span className={styles.dropdownArrow}>▼</span>
            </div>

            {/* Search text input */}
            <div className={styles.searchInputWrap}>
              <span className={styles.searchIconLens}>🔍</span>
              <input
                type="text"
                className={styles.searchInput}
                placeholder={
                  language === 'en'
                    ? 'Search pathology labs, blood tests (e.g. CBC, Lipid, Thyroid, Full body)...'
                    : language === 'hi'
                    ? 'पैथोलॉजी लैब, ब्लड टेस्ट खोजें (जैसे CBC, थायरॉयड, फुल बॉडी)...'
                    : 'પેથોલોજી લેબ, બ્લડ ટેસ્ટ શોધો (દા.ત. CBC, થાઇરોઇડ, ફુલ બોડી)...'
                }
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  className={styles.clearSearchBtn}
                  onClick={() => setSearchQuery('')}
                  title="Clear search"
                >
                  ✕
                </button>
              )}
            </div>

            <button type="button" className={styles.searchActionBtn}>
              <span>{language === 'en' ? 'Search Labs' : language === 'hi' ? 'खोजें' : 'શોધો'}</span>
            </button>
          </div>
        </div>

        {/* 2. Exactly 4 Verified Lab Cards Grid */}
        <div className={styles.labsDeckGrid}>
          {displayedLabs.map((lab) => (
            <div key={lab.id} className={styles.labPassCard}>
              {/* Top Ribbon */}
              <div className={styles.labTopRibbon}>
                <span>🧪 {lab.badge}</span>
                {lab.discountBadge && (
                  <span className={styles.discountBadgePill}>{lab.discountBadge}</span>
                )}
              </div>

              {/* Profile Header */}
              <div className={styles.labProfileHeader}>
                <div className={styles.labIconCircle}>{lab.avatarIcon}</div>

                <div className={styles.labInfoMain}>
                  <h4 className={styles.labName}>{lab.name}</h4>
                  <p className={styles.labTagline}>
                    {language === 'hi' && lab.taglineHi
                      ? lab.taglineHi
                      : language === 'gu' && lab.taglineGu
                      ? lab.taglineGu
                      : lab.tagline}
                  </p>
                  <div className={styles.labAccreditationRow}>
                    <span>🛡️</span>
                    <span>{lab.accreditation}</span>
                  </div>
                </div>
              </div>

              {/* Lab Card Body */}
              <div className={styles.labCardBody}>
                {/* Rating */}
                <div className={styles.ratingRow}>
                  <span className={styles.starIcon}>★</span>
                  <span>{lab.rating}</span>
                  <span className={styles.reviewsCount}>({lab.reviewsCount}+ verified)</span>
                </div>

                {/* Highlights / Perks */}
                <div className={styles.perksList}>
                  <div className={styles.perkItem}>
                    <span>⏱️</span>
                    <span>{lab.homePickupTime}</span>
                  </div>
                  <div className={styles.perkItem}>
                    <span>🏠</span>
                    <span>{lab.homePickupFee}</span>
                  </div>
                  <div className={styles.perkItem}>
                    <span>📱</span>
                    <span>{lab.reportDelivery}</span>
                  </div>
                </div>

                {/* Popular Tests */}
                <div className={styles.popularTestsGroup}>
                  <span className={styles.popularTestsLabel}>
                    {language === 'en'
                      ? 'Popular Tests:'
                      : language === 'hi'
                      ? 'प्रमुख टेस्ट:'
                      : 'મુખ્ય ટેસ્ટ:'}
                  </span>
                  {lab.popularTests.slice(0, 2).map((test, tIdx) => (
                    <div key={tIdx} className={styles.testItemPill}>
                      <span className={styles.testName} title={test.name}>
                        {test.name}
                      </span>
                      <span className={styles.testPrice}>₹{test.price}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Lab Card Footer */}
              <div className={styles.labCardFooter}>
                <div className={styles.labPriceBlock}>
                  <span className={styles.labPriceLabel}>
                    {language === 'en'
                      ? 'Starting from'
                      : language === 'hi'
                      ? 'शुरुआती फीस'
                      : 'પ્રારંભિક ફી'}
                  </span>
                  <span className={styles.labPriceAmount}>₹{lab.startingPrice}</span>
                </div>

                <button
                  type="button"
                  className={styles.bookLabBtn}
                  onClick={() => handleBookClick(lab.name)}
                >
                  <span>
                    {language === 'en'
                      ? 'Book Test'
                      : language === 'hi'
                      ? 'टेस्ट बुक करें'
                      : 'ટેસ્ટ બુક કરો'}
                  </span>
                  <span>→</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* 3. Explore More Labs Button */}
        <div className={styles.exploreMoreWrap}>
          <button
            type="button"
            className={styles.exploreMoreBtn}
            onClick={() => setShowAllLabs(!showAllLabs)}
          >
            <span>
              {showAllLabs
                ? language === 'en'
                  ? 'Show Less Labs ↑'
                  : 'ઓછી લેબ્સ જુઓ ↑'
                : language === 'en'
                ? 'Explore More Diagnostic Labs (150+ Home Tests) →'
                : language === 'hi'
                ? 'और अधिक डायग्नोस्टिक लैब्स देखें (150+ टेस्ट) →'
                : 'વધુ ડાયગ્નોસ્ટિક લેબ્સ જુઓ (150+ હોમ ટેસ્ટ) →'}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

