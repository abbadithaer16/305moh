import type { Lang, Weekday } from './types';

/**
 * Interface text (buttons, labels, headings, form messages).
 * Business content is in site.config.ts. To add English later, add an `en` object
 * with the same keys (TypeScript will list anything missing).
 */
const ar = {
  skip: 'انتقل إلى المحتوى',
  nav: { services: 'الخدمات', cars: 'السيارات', reviews: 'التقييمات', location: 'الموقع' },
  mainNav: 'القائمة الرئيسية',
  menu: 'فتح القائمة',
  closeMenu: 'إغلاق القائمة',
  home: 'الرئيسية',
  book: 'احجز موعد',
  bookShort: 'احجز',
  bookWhatsApp: 'احجز على واتساب',
  callNow: 'اتصل الآن',
  call: 'اتصال',
  whatsapp: 'واتساب',
  directions: 'الاتجاهات',
  quickContact: 'تواصل سريع',
  /* WhatsApp messages (the line "حجز من الموقع ✅" is added above each one) */
  generalMessage: 'مرحباً، أود حجز موعد لسيارتي.',
  serviceMessage: (service: string) => `مرحباً، أود الاستفسار عن: ${service}`,
  carMessage: (car: string) => `مرحباً، أود حجز موعد صيانة لسيارتي ${car}.`,
  carServiceMessage: (service: string, car: string) => `مرحباً، أود الاستفسار عن: ${service} – ${car}`,
  rating: {
    onGoogle: (value: string) => `${value} على Google`,
    reviewsWord: 'تقييم',
    label: (value: string, count: string) => `التقييم ${value} من 5 على Google، ${count} تقييم`,
  },
  services: { title: 'خدماتنا', main: 'تخصصنا الأساسي', ask: 'اسأل على واتساب' },
  cars: {
    title: 'السيارات التي نخدمها',
    intro: 'اختر سيارتك لتشوف خدماتنا لها وتحجز مباشرة.',
    pageTitle: (car: string) => `صيانة ${car} في عمّان`,
    /* the same title in two parts, so the model name never breaks across lines */
    titleBefore: 'صيانة',
    titleAfter: 'في عمّان',
    metaTitle: (car: string, latin: string, name: string) => `صيانة ${car} (${latin}) في عمّان | ${name}`,
    metaDescription: (car: string, latin: string, services: string, area: string) =>
      `صيانة ${car} (${latin}) في ${area}: ${services}. احجز على واتساب.`,
    intro2: (car: string, area: string) => `نستقبل ${car} في مركزنا في ${area}، متخصصين بالسيارات الكهربائية والهايبرد.`,
    common: (car: string) => `خدمات شائعة لـ ${car}`,
    bookCar: (car: string) => `احجز صيانة ${car}`,
    others: 'سيارات أخرى نخدمها',
    breadcrumb: 'مسار الصفحة',
  },
  gallery: { title: 'من مركزنا' },
  reviews: {
    title: 'آراء زبائننا',
    google: 'شوف كل التقييمات على Google',
    fromGoogle: 'من تقييمات Google',
    stars: (n: number) => `${n} من 5 نجوم`,
  },
  location: {
    title: 'الموقع وساعات الدوام',
    address: 'العنوان',
    hours: 'ساعات الدوام',
    phone: 'الهاتف وواتساب',
    closed: 'مغلق',
    mapTitle: 'خريطة موقع مركز انفيرتر على Google Maps',
  },
  booking: {
    title: 'احجز موعدك',
    intro: 'عبّئ البيانات، وسيفتح واتساب برسالة جاهزة تصل مباشرة لفريقنا.',
    name: 'الاسم',
    phone: 'رقم الهاتف',
    phonePlaceholder: '07XXXXXXXX',
    car: 'موديل السيارة',
    carPlaceholder: 'مثال: نيسان ليف',
    year: 'سنة الصنع',
    yearPlaceholder: 'مثال: 2018',
    optional: 'اختياري',
    problem: 'المشكلة',
    choose: 'اختر',
    submit: 'أرسل على واتساب',
    privacy: 'تُرسل بياناتك مباشرة على واتساب، ولا يُحفظ أي شيء على الموقع.',
    sent: 'سيفتح واتساب الآن برسالتك. إذا لم يفتح، اضغط على الرابط:',
    openAgain: 'افتح واتساب',
    errors: {
      name: 'اكتب اسمك من فضلك.',
      phoneEmpty: 'اكتب رقم هاتفك من فضلك.',
      phone: 'رقم الهاتف غير صحيح. اكتبه بهذا الشكل: 0791234567',
      car: 'اكتب موديل سيارتك من فضلك.',
      year: (max: number) => `سنة الصنع يجب أن تكون بين 1990 و${max}.`,
      problem: 'اختر المشكلة من القائمة.',
      summary: 'بعض الحقول بحاجة لتعديل، راجع الملاحظات تحت كل حقل.',
    },
    message: {
      hello: 'مرحباً، أود حجز موعد.',
      name: 'الاسم',
      phone: 'رقم الهاتف',
      car: 'السيارة',
      year: 'سنة الصنع',
      problem: 'المشكلة',
    },
  },
  footer: { hours: 'ساعات الدوام', contact: 'تواصل', cars: 'السيارات التي نخدمها' },
  notFound: { title: 'الصفحة غير موجودة', text: 'الرابط الذي فتحته غير صحيح أو تم نقله.', home: 'العودة إلى الصفحة الرئيسية' },
  weekdays: {
    sat: 'السبت',
    sun: 'الأحد',
    mon: 'الاثنين',
    tue: 'الثلاثاء',
    wed: 'الأربعاء',
    thu: 'الخميس',
    fri: 'الجمعة',
  } satisfies Record<Weekday, string>,
};

export type Dictionary = typeof ar;

const dictionaries: Partial<Record<Lang, Dictionary>> = { ar };

export function getDictionary(lang: Lang): Dictionary {
  return dictionaries[lang] ?? ar;
}
