import React from 'react'
import CourseTemplate from '../components/CourseTemplate'

const course = {
  title: 'Quran Reading',
  arabic: 'اقْرَأْ بِاسْمِ رَبِّكَ',
  ayah: 'اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ',
  ayahTranslation: '"Read in the name of your Lord who created." — Surah Al-Alaq 96:1',
  color: '#1a5c8c',
  level: 'Beginners',
  duration: '4–8 Months',
  intro: 'Our Quran Reading course is the perfect starting point for anyone who wishes to read the Holy Quran in Arabic. Beginning with the Noorani Qaida — the essential primer for Arabic reading — students progressively build their skills until they can read the entire Quran fluently and smoothly. This course is specially designed for absolute beginners of all ages, making it accessible and enjoyable for both children and adults.',
  objectives: [
    'Recognize and write all Arabic letters in their isolated and connected forms',
    'Read Arabic words with correct Harakat (vowel marks)',
    'Complete Noorani Qaida with mastery of all exercises',
    'Read short Surahs of the Quran fluently',
    'Understand basic Arabic reading rules (Madd, Sukoon, Shaddah)',
    'Progress to reading complete Juz with fluency and confidence',
  ],
  curriculum: [
    {
      title: 'Noorani Qaida — Foundation',
      topics: ['Arabic letters (Huroof Tahajji)', 'Letter forms (isolated, initial, medial, final)', 'Joining letters to form words', 'Basic vowels (Harakat)'],
    },
    {
      title: 'Vowels and Signs',
      topics: ['Fatha, Kasra and Damma', 'Tanween (double vowels)', 'Sukoon (absence of vowel)', 'Shaddah (gemination)'],
    },
    {
      title: 'Quranic Reading Practice',
      topics: ['Short Surahs from Juz Amma', 'Reading exercises from the Quran', 'Common Arabic words in Quran', 'Connecting letters into flowing text'],
    },
    {
      title: 'Fluency Building',
      topics: ['Reading longer Surahs with confidence', 'Speed and accuracy improvement', 'Recognition of common Quranic patterns', 'Introduction to Tajweed signs'],
    },
  ],
  whoFor: [
    { icon: '🌱', text: 'Complete beginners with no prior Arabic or Quran reading knowledge' },
    { icon: '🧒', text: 'Young children ready to start their Quranic journey' },
    { icon: '🔄', text: 'Adults who never had the opportunity to learn as a child' },
    { icon: '📚', text: 'Those who know some letters but need structured learning' },
  ],
}

export default function QuranReading() {
  return <CourseTemplate course={course} />
}
