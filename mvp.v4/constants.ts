import { Question } from './types';

export const PSYCHOMETRIC_QUESTIONS: Question[] = [
  { id: 1, text: "از ملاقات با آدم‌های جدید لذت می‌برم.", category: "Extraversion" },
  { id: 2, text: "معمولاً پر از انرژی هستم.", category: "Extraversion" },
  { id: 3, text: "همیشه برای کارهایم برنامه‌ریزی می‌کنم.", category: "Conscientiousness" },
  { id: 4, text: "به جزئیات دقت زیادی دارم.", category: "Conscientiousness" },
  { id: 5, text: "ایده‌های انتزاعی برایم جذاب هستند.", category: "Openness" },
  { id: 6, text: "تخیل قوی دارم.", category: "Openness" },
  { id: 7, text: "به راحتی دچار استرس می‌شوم.", category: "Neuroticism" },
  { id: 8, text: "اغلب احساس نگرانی می‌کنم.", category: "Neuroticism" },
  { id: 9, text: "دوست دارم به دیگران کمک کنم.", category: "Agreeableness" },
  { id: 10, text: "معمولاً با دیگران همدلی می‌کنم.", category: "Agreeableness" }
];

export const MOCK_COURSES = [
  { id: 'c1', title: 'دوره جامع برنامه نویسی فرانت‌اند', duration: '3 ماه', type: 'تخصصی' },
  { id: 'c2', title: 'اصول و فنون مذاکره و فروش', duration: '1 ماه', type: 'عمومی' },
  { id: 'c3', title: 'مدیریت دیجیتال مارکتینگ', duration: '2 ماه', type: 'تخصصی' },
  { id: 'c4', title: 'مهارت‌های نرم در محیط کار', duration: '2 هفته', type: 'عمومی' },
];