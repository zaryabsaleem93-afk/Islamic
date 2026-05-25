import React from 'react'
import CourseTemplate from '../components/CourseTemplate'

const course = {
  title: 'Quran Recitation',
  arabic: 'وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا',
  ayah: 'وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا',
  ayahTranslation: '"And recite the Quran with measured recitation." — Surah Al-Muzzammil 73:4',
  color: 'var(--emerald)',
  level: 'All Levels',
  duration: '3–6 Months',
  intro: 'Our Quran Recitation course is designed to help you recite the Holy Quran beautifully and correctly, following the rules of Tajweed as established by the Prophet Muhammad ﷺ. Whether you are a complete beginner or someone looking to refine their recitation, this course provides structured, personalized lessons to develop your skills in proper pronunciation, melodious recitation, and adherence to the divine rules of Tajweed.',
  objectives: [
    'Correctly pronounce all Arabic letters from their proper Makharij (points of articulation)',
    'Apply fundamental Tajweed rules in continuous recitation',
    'Understand and apply Ghunna, Idghaam, Iqlab and Ikhfa rules',
    'Recite with the Sifaat (characteristics) of each letter correctly',
    'Develop a melodious and beautiful recitation style',
    'Learn the rules of Waqf (stopping) and Ibtidaa (starting)',
  ],
  curriculum: [
    {
      title: 'Arabic Alphabet & Makharij',
      topics: ['Arabic alphabet recognition', 'Points of articulation (Makharij)', 'Heavy and light letters (Tafkheem & Tarqeeq)', 'Basic pronunciation exercises'],
    },
    {
      title: 'Fundamental Tajweed Rules',
      topics: ['Rules of Noon Saakin and Tanween', 'Idghaam, Ikhfa, Iqlab, Izhar', 'Rules of Meem Saakin', 'Qalqalah letters and rules'],
    },
    {
      title: 'Madd (Elongation) Rules',
      topics: ['Natural Madd (Madd Tabee\'i)', 'Connected and Separated Madd', 'Mandatory and Optional Madd', 'Madd Arid Lissukoon'],
    },
    {
      title: 'Advanced Recitation',
      topics: ['Rules of stopping (Waqf)', 'Rules of starting (Ibtidaa)', 'Special recitation signs', 'Recitation of Juz Amma with Tajweed'],
    },
  ],
  whoFor: [
    { icon: '🧒', text: 'Children (ages 5+) learning the Quran for the first time' },
    { icon: '👦', text: 'Teens who want to improve their recitation quality' },
    { icon: '👨', text: 'Adults who learned to read but want to correct their Tajweed' },
    { icon: '👴', text: 'Seniors who wish to recite Quran more beautifully' },
  ],
}

export default function QuranRecitation() {
  return <CourseTemplate course={course} />
}
