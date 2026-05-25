import React from 'react'
import CourseTemplate from '../components/CourseTemplate'

const course = {
  title: 'Quran Translation',
  arabic: 'أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ',
  ayah: 'أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ',
  ayahTranslation: '"Do they not reflect upon the Quran?" — Surah An-Nisa 4:82',
  color: '#7c3c8c',
  level: 'Intermediate',
  duration: 'Ongoing',
  intro: 'Understanding the Quran is the path to connecting deeply with the Word of Allah. Our Quran Translation course guides students through the meanings, context, and wisdom of the Holy Quran. Through word-by-word translation, detailed Tafseer, and contextual understanding, you will develop a profound relationship with the Quran that transforms your prayer, your character, and your daily life.',
  objectives: [
    'Understand the word-by-word meaning of Quranic verses',
    'Learn the Asbab al-Nuzul (occasions of revelation) for key verses',
    'Understand the themes and structure of each Surah',
    'Apply Quranic guidance in everyday life situations',
    'Develop familiarity with classical Tafseer works',
    'Connect emotionally and spiritually with the divine message',
  ],
  curriculum: [
    {
      title: 'Introduction to Quranic Arabic',
      topics: ['Basic Quranic vocabulary', 'Common roots and patterns', 'Word-by-word translation technique', 'Introduction to Arabic grammar basics'],
    },
    {
      title: 'Juz Amma — Translation & Tafseer',
      topics: ['Detailed study of last Juz Surahs', 'Historical context and revelation occasions', 'Moral lessons from each Surah', 'Application in daily worship'],
    },
    {
      title: 'Selected Surahs — Deep Study',
      topics: ['Surah Al-Fatiha — The opening', 'Surah Al-Baqarah — Key passages', 'Surah Yaseen and Al-Kahf', 'Surahs for specific occasions'],
    },
    {
      title: 'Tafseer Methodology',
      topics: ['Types of Tafseer (Bil-Ma\'thur, Bil-Ra\'y)', 'Tafseer of Quran by Quran', 'Tafseer through Hadith', 'Understanding Muhkam and Mutashabih verses'],
    },
  ],
  whoFor: [
    { icon: '🙏', text: 'Muslims who want to understand what they recite in Salah' },
    { icon: '📖', text: 'Quran readers who wish to go deeper into meanings' },
    { icon: '🌱', text: 'New Muslims seeking to understand Islam through the Quran' },
    { icon: '👨‍👩‍👧', text: 'Parents wanting to teach Quran understanding to their children' },
  ],
}

export default function QuranTranslation() {
  return <CourseTemplate course={course} />
}
