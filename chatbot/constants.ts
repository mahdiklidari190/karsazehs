import { Question } from './types';

export const QUESTIONS: Question[] = [
  { id: 1, text: "من همیشه آماده یادگیری چیزهای جدید هستم.", trait: 'openness' },
  { id: 2, text: "من کارهایم را با برنامه ریزی دقیق انجام می‌دهم.", trait: 'conscientiousness' },
  { id: 3, text: "من از بودن در جمع انرژی می‌گیرم.", trait: 'extraversion' },
  { id: 4, text: "من معمولا به دیگران اعتماد می‌کنم و با آنها همدلی دارم.", trait: 'agreeableness' },
  { id: 5, text: "من اغلب نگران چیزهای کوچک می‌شوم.", trait: 'neuroticism' },
  { id: 6, text: "تخیل قوی دارم و به هنر علاقه مندم.", trait: 'openness' },
  { id: 7, text: "همیشه وسایلم مرتب و سر جای خودشان هستند.", trait: 'conscientiousness' },
  { id: 8, text: "شروع کننده گفتگو در جمع‌ها هستم.", trait: 'extraversion' },
  { id: 9, text: "ترجیح می‌دهم همکاری کنم تا رقابت.", trait: 'agreeableness' },
  { id: 10, text: "در موقعیت‌های استرس‌زا به راحتی آشفته می‌شوم.", trait: 'neuroticism' },
];

export const MOCK_JOBS = [
  {
    id: 'job_1',
    companyId: 'comp_1',
    companyName: 'شرکت فناوران پیشرو',
    title: 'توسعه‌دهنده فرانت‌اند',
    description: 'مسلط به React و Tailwind CSS. توانایی کار تیمی بالا.',
    requiredSkills: ['React', 'TypeScript', 'CSS', 'Git'],
    salaryRange: '15-20 میلیون تومان'
  },
  {
    id: 'job_2',
    companyId: 'comp_2',
    companyName: 'آژانس خلاقیت نو',
    title: 'طراح گرافیک',
    description: 'خلاق، مسلط به فتوشاپ و ایلاستریتور. آشنا با هوش مصنوعی.',
    requiredSkills: ['Photoshop', 'Illustrator', 'Design Thinking'],
    salaryRange: '12-18 میلیون تومان'
  }
];