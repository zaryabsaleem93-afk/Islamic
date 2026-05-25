import React from 'react'
import CourseTemplate from '../components/CourseTemplate'

const course = {
  title: 'Quran Memorization',
  arabic: 'إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ',
  ayah: 'إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ',
  ayahTranslation: '"Indeed, it is We who sent down the Quran and indeed, We will be its guardian." — Surah Al-Hijr 15:9',
  color: '#8c4a1a',
  level: 'All Levels',
  duration: '2–3 Years (Full Hifz)',
  intro: 'Becoming a Hafiz of the Holy Quran is among the greatest honors a Muslim can achieve in this world. Our Quran Memorization program provides a structured, proven pathway to memorize the complete Quran under expert guidance. With personalized attention, effective memory techniques, regular Sabaq and Manzil revision sessions, we ensure that each student memorizes the Quran firmly and correctly — a companion for life in this world and an intercessor on the Day of Judgement.',
  objectives: [
    'Memorize the complete Holy Quran with correct Tajweed',
    'Build a strong daily routine of new memorization (Sabaq) and revision',
    'Develop effective techniques for long-term retention of verses',
    'Revise previously memorized portions (Manzil) systematically',
    'Complete memorization with the ability to recite from memory in Salah',
    'Optionally pursue Ijazah (chain of authority) from the teacher',
  ],
  curriculum: [
    {
      title: 'Preparation Phase',
      topics: ['Perfecting Tajweed before beginning Hifz', 'Establishing a memorization schedule', 'Understanding the methodology (Sabaq, Sabqi, Manzil)', 'Begin with Juz Amma (30th Juz)'],
    },
    {
      title: 'Phase 1 — Juz 30 to 26',
      topics: ['Short Surahs for building confidence', 'Daily new memorization (Sabaq)', 'Weekly revision (Sabqi)', 'Monthly full revision (Manzil)'],
    },
    {
      title: 'Phase 2 — Juz 25 to 11',
      topics: ['Longer Surahs and passages', 'Increased daily target', 'Strong revision routine', 'Regular testing and feedback'],
    },
    {
      title: 'Phase 3 — Juz 10 to 1 & Completion',
      topics: ['Final sections memorization', 'Intensive revision of complete Quran', 'Daur (complete Quran review)', 'Certification and Ijazah'],
    },
  ],
  whoFor: [
    { icon: '🌟', text: 'Children aged 6+ who wish to become a Hafiz of Quran' },
    { icon: '🎯', text: 'Teenagers with a strong determination to memorize the Quran' },
    { icon: '💪', text: 'Adults who want to begin or continue their memorization journey' },
    { icon: '🔄', text: 'Those who memorized before but need to revise and strengthen their Hifz' },
  ],
}

export default function QuranMemorization() {
  return <CourseTemplate course={course} />
}
