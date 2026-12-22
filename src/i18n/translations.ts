import type { ActivityCategory, Language, SocialGroup, TravelMode } from '../types';

export interface Translations {
  appName: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCta: string;
  heroSecondaryCta: string;
  heroBadge: string;
  heroStatsPlaces: string;
  heroStatsNoSignup: string;
  heroStatsSmartTime: string;
  howItWorksTitle: string;
  howSteps: { title: string; desc: string }[];
  navHome: string;
  navDiscover: string;
  navFavorites: string;
  navStudentDeals: string;
  navReminder: string;
  themeLight: string;
  themeDark: string;
  // Questionnaire
  stepOf: string;
  back: string;
  next: string;
  seeResults: string;
  step1Title: string;
  step1Subtitle: string;
  detectGps: string;
  detectingGps: string;
  gpsSuccess: string;
  gpsOutOfJerusalem: string;
  gpsDenied: string;
  gpsUnsupported: string;
  searchLocationPlaceholder: string;
  campusesGroup: string;
  neighborhoodsGroup: string;
  step2Title: string;
  step2Subtitle: string;
  budgetFree: string;
  budgetUnlimited: string;
  customBudgetLabel: string;
  upToBudget: string;
  currency: string;
  step3Title: string;
  step3Subtitle: string;
  timeBufferNote: string;
  step4Title: string;
  step4Subtitle: string;
  // Categories
  allCategories: string;
  categories: Record<ActivityCategory, string>;
  // Social groups
  socialGroups: Record<SocialGroup, { label: string; desc: string }>;
  // Travel modes
  travelModes: Record<TravelMode, string>;
  // Results
  resultsTitle: string;
  resultsCount: string;
  editAnswers: string;
  listView: string;
  mapView: string;
  surpriseMe: string;
  buildItinerary: string;
  hideLikelyClosed: string;
  onlyVerifiedDeals: string;
  sortBestMatch: string;
  sortNearest: string;
  sortCheapest: string;
  // Weather
  weatherLiveTitle: string;
  weatherUnavailableTitle: string;
  weatherPleasantAdvice: string;
  weatherRainyAdvice: string;
  weatherColdAdvice: string;
  weatherHotAdvice: string;
  weatherAuto: string;
  weatherIndoor: string;
  weatherOutdoor: string;
  // Activity Card & Details
  free: string;
  estimatedPrefix: string;
  distanceKm: string;
  travelOneWay: string;
  roundTrip: string;
  activityDuration: string;
  safetyBuffer: string;
  totalRequired: string;
  remainingFree: string;
  minutesShort: string;
  hoursShort: string;
  sourceOsrm: string;
  sourceEstimated: string;
  open247: string;
  likelyOpen: string;
  likelyClosed: string;
  hoursUnverified: string;
  indoor: string;
  outdoor: string;
  indoorOutdoor: string;
  verifiedStudentDeal: string;
  btnNavigate: string;
  btnDetails: string;
  btnSave: string;
  btnSaved: string;
  btnShare: string;
  copiedToClipboard: string;
  // Detail modal
  detailTimeBreakdown: string;
  detailOpeningHours: string;
  detailReservation: string;
  detailStudentDiscount: string;
  detailNoVerifiedDiscount: string;
  detailAddress: string;
  detailHonestyDisclaimer: string;
  reservationNone: string;
  reservationRecommended: string;
  reservationRequired: string;
  close: string;
  // Empty State
  emptyTitle: string;
  emptySubtitle: string;
  emptySuggestionBudget: string;
  emptySuggestionTime: string;
  emptySuggestionCategory: string;
  emptySuggestionClosed: string;
  emptyResetFilters: string;
  // Surprise Me
  surpriseTitle: string;
  surpriseSubtitle: string;
  surpriseRollAgain: string;
  // Itinerary
  itineraryTitle: string;
  itinerarySubtitle: string;
  itineraryEmpty: string;
  itineraryRegenerate: string;
  itineraryTotalCost: string;
  itineraryTotalTime: string;
  itineraryRemaining: string;
  itineraryReturnLeg: string;
  itineraryStartFrom: string;
  itineraryStepTravel: string;
  // Return to class reminder
  reminderTitle: string;
  reminderSubtitle: string;
  reminderClassTimeLabel: string;
  reminderReturnTravelLabel: string;
  reminderLeaveBy: string;
  reminderCountdown: string;
  reminderTimeToLeave: string;
  reminderActive: string;
  reminderSetBtn: string;
  reminderClearBtn: string;
  reminderBufferIncluded: string;
  // Favorites & Student Deals views
  favoritesTitle: string;
  favoritesEmpty: string;
  favoritesExploreCta: string;
  studentDealsTitle: string;
  studentDealsSubtitle: string;
  studentDealsHonestyNote: string;
  // Days of week
  daysOfWeek: string[];
  closedLabel: string;
  // Honesty Footer
  footerDisclaimer: string;
  // Map
  mapYourLocation: string;
  mapOpenDetails: string;
}

export const translations: Record<Language, Translations> = {
  he: {
    appName: 'JERU GO',
    tagline: 'ירושלים בקצב שלך',
    heroTitle: 'ירושלים בקצב שלך',
    heroSubtitle: 'יש לכם זמן פנוי? אנחנו נמצא לכם מה לעשות',
    heroCta: 'בואו נתחיל',
    heroSecondaryCta: 'הטבות סטודנטים',
    heroBadge: 'לסטודנטים וצעירים בירושלים • ללא הרשמה',
    heroStatsPlaces: '40+ מקומות אמיתיים בעיר',
    heroStatsNoSignup: 'ללא הרשמה חובה',
    heroStatsSmartTime: 'חישוב זמני הגעה + מרווח ביטחון',
    howItWorksTitle: 'איך זה עובד ב-4 צעדים פשוטים',
    howSteps: [
      { title: 'מיקום נוכחי', desc: 'זיהוי GPS או בחירת קמפוס/שכונה בירושלים' },
      { title: 'תקציב לאדם', desc: 'מחינם ועד גמיש – עם סליידר מותאם אישית' },
      { title: 'זמן פנוי', desc: 'אנחנו מחשבים הלוך-חזור + 10 דקות ביטחון' },
      { title: 'עם מי יוצאים', desc: 'לבד, דייט, חברים, משפחה או קבוצת סטודנטים' },
    ],
    navHome: 'בית',
    navDiscover: 'המלצות',
    navFavorites: 'מועדפים',
    navStudentDeals: 'הטבות סטודנטים',
    navReminder: 'תזכורת לשיעור',
    themeLight: 'מצב בהיר',
    themeDark: 'מצב כהה',
    stepOf: 'שלב {current} מתוך {total}',
    back: 'חזרה',
    next: 'המשך',
    seeResults: 'מצא לי מה לעשות',
    step1Title: 'מאיפה אתם יוצאים עכשיו?',
    step1Subtitle: 'זהו את המיקום הנוכחי ב-GPS או בחרו קמפוס או שכונה בירושלים',
    detectGps: 'זהה את המיקום שלי ב-GPS',
    detectingGps: 'מאתר מיקום...',
    gpsSuccess: 'המיקום זוהה בהצלחה בירושלים',
    gpsOutOfJerusalem: 'נראה שהמיקום שזוהה מחוץ לאזור ירושלים — בחרו קמפוס או שכונה להתנסות במדויק.',
    gpsDenied: 'לא התקבלה הרשאת מיקום. ניתן לבחור קמפוס או שכונה מהרשימה.',
    gpsUnsupported: 'הדפדפן לא תומך ב-GPS. בחרו מיקום מהרשימה.',
    searchLocationPlaceholder: 'חיפוש קמפוס או שכונה (למשל: הר הצופים, בצלאל, רחביה)...',
    campusesGroup: 'קמפוסים ומכללות',
    neighborhoodsGroup: 'שכונות ומרכזים בירושלים',
    step2Title: 'מה התקציב שלכם לאדם?',
    step2Subtitle: 'נסנן המלצות שמתאימות לכיס שלכם (המחירים הם הערכות)',
    budgetFree: 'חינם (₪0)',
    budgetUnlimited: 'ללא הגבלה',
    customBudgetLabel: 'או התאימו תקציב אישי עם הסליידר:',
    upToBudget: 'עד ₪{amount}',
    currency: '₪',
    step3Title: 'כמה זמן פנוי יש לכם?',
    step3Subtitle: 'נחשב נסיעה/הליכה הלוך-חזור, משך הפעילות + 10 דקות מרווח ביטחון',
    timeBufferNote: 'כל המלצה כוללת מרווח ביטחון של 10 דקות כדי שלא תאחרו',
    step4Title: 'עם מי אתם יוצאים?',
    step4Subtitle: 'נתאים את האווירה והמקומות בדיוק להרכב שלכם',
    allCategories: 'הכול',
    categories: {
      food: 'אוכל',
      coffee: 'קפה',
      desserts: 'קינוחים',
      sports: 'ספורט',
      games: 'משחקים',
      nature: 'טבע',
      romantic: 'דייט רומנטי',
      culture: 'תרבות',
      shopping: 'קניות',
      studying: 'לימודים',
    },
    socialGroups: {
      alone: { label: 'לבד', desc: 'זמן איכות, שקט, קפה או לימודים' },
      couple: { label: 'זוג', desc: 'תצפיות, בתי קפה, תרבות ודייטים' },
      friends: { label: 'חברים', desc: 'אוכל, משחקים, שוק ובילוי קליל' },
      family: { label: 'משפחה', desc: 'פארקים, מוזיאונים ומקומות נגישים' },
      student_group: { label: 'קבוצת סטודנטים', desc: 'משתלם, נגיש לקמפוס וכיף ביחד' },
    },
    travelModes: {
      walk: 'הליכה',
      transit: 'תחב"צ',
      car: 'רכב',
    },
    resultsTitle: 'המלצות מותאמות במיוחד עבורכם',
    resultsCount: 'נמצאו {count} אפשרויות שמתאימות לזמן ולתקציב',
    editAnswers: 'עריכת תשובות',
    listView: 'רשימה',
    mapView: 'מפה',
    surpriseMe: 'הפתיעו אותי!',
    buildItinerary: 'בנה לי מסלול',
    hideLikelyClosed: 'הסתר מקומות שכנראה סגורים עכשיו',
    onlyVerifiedDeals: 'רק עם הטבת סטודנט מאומתת',
    sortBestMatch: 'הכי מתאים',
    sortNearest: 'הכי קרוב',
    sortCheapest: 'הכי זול',
    weatherLiveTitle: 'מזג אוויר חי בירושלים',
    weatherUnavailableTitle: 'מזג אוויר חי לא זמין כרגע — בחרו העדפה ידנית',
    weatherPleasantAdvice: 'מזג אוויר נעים בחוץ — מושלם לטיול, פארקים ותצפיות',
    weatherRainyAdvice: 'גשום או רטוב בחוץ — נותנים עדיפות למקומות מקורים',
    weatherColdAdvice: 'קריר בירושלים — מקומות חמימים ומקורים מקבלים עדיפות',
    weatherHotAdvice: 'חם בחוץ — נותנים עדיפות למקומות ממוזגים ומוצלים',
    weatherAuto: 'אוטומטי',
    weatherIndoor: 'מקורה בלבד',
    weatherOutdoor: 'בחוץ בלבד',
    free: 'חינם',
    estimatedPrefix: 'משוער ~',
    distanceKm: '{km} ק"מ',
    travelOneWay: 'הגעה לכיוון',
    roundTrip: 'הלוך-חזור',
    activityDuration: 'משך פעילות',
    safetyBuffer: 'מרווח ביטחון',
    totalRequired: 'סה"כ זמן נדרש',
    remainingFree: 'זמן פנוי שנותר',
    minutesShort: 'דק\'',
    hoursShort: 'ש\'',
    sourceOsrm: 'מסלול OSRM',
    sourceEstimated: 'הערכת מרחק',
    open247: 'פתוח 24/7',
    likelyOpen: 'כנראה פתוח (משוער)',
    likelyClosed: 'כנראה סגור (משוער)',
    hoursUnverified: 'שעות לא מאומתות',
    indoor: 'מקורה',
    outdoor: 'בחוץ',
    indoorOutdoor: 'פנים וחוץ',
    verifiedStudentDeal: 'הטבת סטודנט מאומתת',
    btnNavigate: 'ניווט',
    btnDetails: 'פרטים נוספים',
    btnSave: 'שמירה',
    btnSaved: 'נשמר',
    btnShare: 'שיתוף',
    copiedToClipboard: 'הקישור ופרטי הפעילות הועתקו לשיתוף!',
    detailTimeBreakdown: 'חישוב זמן מלא (כולל מרווח ביטחון של 10 דק\')',
    detailOpeningHours: 'שעות פתיחה משוערות',
    detailReservation: 'הזמנת מקום',
    detailStudentDiscount: 'הטבת סטודנטים',
    detailNoVerifiedDiscount: 'אין מידע מאומת על הנחת סטודנטים — מומלץ לשאול במקום עם תעודת סטודנט.',
    detailAddress: 'כתובת',
    detailHonestyDisclaimer: 'שימו לב: מחירים ושעות פעילות הם הערכות בלבד ואינם משקפים זמינות חיה. מומלץ לוודא לפני היציאה, במיוחד בשישי, שבת וחגים.',
    reservationNone: 'ללא צורך בהזמנה',
    reservationRecommended: 'מומלץ להזמין מראש',
    reservationRequired: 'נדרשת הזמנה מראש',
    close: 'סגירה',
    emptyTitle: 'לא נמצאו פעילויות שנכנסות בדיוק בכל המגבלות',
    emptySubtitle: 'נסו אחד מהשינויים המהירים למטה כדי לגלות אפשרויות קרובות בירושלים:',
    emptySuggestionBudget: 'הגדל תקציב ל-₪{amount}',
    emptySuggestionTime: 'הוסף עוד {minutes} דקות לזמן הפנוי',
    emptySuggestionCategory: 'הצג את כל הקטגוריות',
    emptySuggestionClosed: 'הצג גם מקומות שכנראה סגורים עכשיו',
    emptyResetFilters: 'נקה מסננים',
    surpriseTitle: 'ההפתעה שלנו עבורכם!',
    surpriseSubtitle: 'בחרנו עבורכם פעילות שמתאימה בדיוק למיקום, לתקציב ולזמן שלכם',
    surpriseRollAgain: 'הגרלה נוספת',
    itineraryTitle: 'מסלול אישי מותאם לזמן ולתקציב',
    itinerarySubtitle: 'שילבנו עבורכם עצירות סמוכות כולל זמני מעבר, חזרה לנקודת המוצא ומרווח ביטחון של 10 דקות',
    itineraryEmpty: 'הזמן או התקציב הנוכחיים מספיקים לפעילות בודדת — נסו להגדיל ל-90+ דקות כדי לבנות מסלול רב-תחנות.',
    itineraryRegenerate: 'בנה מסלול חלופי',
    itineraryTotalCost: 'עלות משוערת כוללת',
    itineraryTotalTime: 'סה"כ זמן מסלול',
    itineraryRemaining: 'זמן ספייר',
    itineraryReturnLeg: 'חזרה לנקודת המוצא + 10 דק\' ביטחון',
    itineraryStartFrom: 'יציאה מ:',
    itineraryStepTravel: 'מעבר לתחנה (~{min} דק\')',
    reminderTitle: 'תזכורת חזרה לשיעור / פגישה',
    reminderSubtitle: 'הזינו מתי אתם צריכים לחזור — נחשב מתי בדיוק לצאת חזרה כולל 10 דק\' מרווח ביטחון',
    reminderClassTimeLabel: 'שעת השיעור או החזרה הנדרשת',
    reminderReturnTravelLabel: 'זמן נסיעה משוער חזרה (דקות)',
    reminderLeaveBy: 'שעת יציאה מומלצת חזרה:',
    reminderCountdown: 'זמן שנותר עד היציאה חזרה',
    reminderTimeToLeave: 'הגיע הזמן לצאת חזרה לשיעור!',
    reminderActive: 'תזכורת פעילה',
    reminderSetBtn: 'הפעל תזכורת',
    reminderClearBtn: 'בטל תזכורת',
    reminderBufferIncluded: 'כולל 10 דקות מרווח ביטחון אוטומטי',
    favoritesTitle: 'המקומות ששמרתם',
    favoritesEmpty: 'עדיין לא שמרתם פעילויות. לחצו על אייקון הלב בכל כרטיס כדי לשמור למועדפים (נשמר מקומית בדפדפן).',
    favoritesExploreCta: 'גלו פעילויות בירושלים',
    studentDealsTitle: 'הטבות סטודנטים ומקומות חינמיים',
    studentDealsSubtitle: 'מציגים רק הטבות סטודנטים מוכרות ומאומתות (תעריפי סטודנט רשמיים) לצד מרחבים חינמיים לחלוטין.',
    studentDealsHonestyNote: 'איננו מציגים הנחות פיקטיביות. יש להציג תעודת סטודנט בתוקף ולבדוק תעריף עדכני במקום.',
    daysOfWeek: ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'],
    closedLabel: 'סגור',
    footerDisclaimer: 'JERU GO • מידע על מחירים ושעות פעילות מבוסס על הערכות מקומיות ואינו מהווה זמינות בזמן אמת. זמני נסיעה מבוססים על OSRM כאשר זמין או על הערכת מרחק עירונית.',
    mapYourLocation: 'נקודת המוצא שלך',
    mapOpenDetails: 'לפרטים',
  },
  ar: {
    appName: 'JERU GO',
    tagline: 'القدس على إيقاعك',
    heroTitle: 'القدس على إيقاعك',
    heroSubtitle: 'لديكم وقت فراغ؟ سنجد لكم أفضل ما يمكن فعله الآن',
    heroCta: 'لنبدأ الآن',
    heroSecondaryCta: 'عروض الطلاب',
    heroBadge: 'للطلاب والشباب في القدس • بدون تسجيل',
    heroStatsPlaces: '+40 مكاناً حقيقياً في القدس',
    heroStatsNoSignup: 'بدون تسجيل إلزامي',
    heroStatsSmartTime: 'حساب وقت الوصول + 10 دقائق أمان',
    howItWorksTitle: 'كيف يعمل التطبيق في 4 خطوات بسيطة',
    howSteps: [
      { title: 'موقعك الحالي', desc: 'تحديد عبر GPS أو اختيار جامعة أو حي في القدس' },
      { title: 'الميزانية للشخص', desc: 'من مجاني إلى مفتوح مع شريط تمرير مخصص' },
      { title: 'الوقت المتاح', desc: 'نحسب الذهاب والإياب + 10 دقائق هامش أمان' },
      { title: 'مع من تخرج', desc: 'بمفردك، ثنائي، أصدقاء، عائلة أو مجموعة طلاب' },
    ],
    navHome: 'الرئيسية',
    navDiscover: 'التوصيات',
    navFavorites: 'المفضلة',
    navStudentDeals: 'عروض الطلاب',
    navReminder: 'تذكير المحاضرة',
    themeLight: 'الوضع الفاتح',
    themeDark: 'الوضع الداكن',
    stepOf: 'الخطوة {current} من {total}',
    back: 'رجوع',
    next: 'التالي',
    seeResults: 'اكتشف الأنشطة',
    step1Title: 'من أين تنطلق الآن؟',
    step1Subtitle: 'حدد موقعك عبر GPS أو اختر حرماً جامعياً أو حياً في القدس',
    detectGps: 'تحديد موقعي عبر GPS',
    detectingGps: 'جارٍ تحديد الموقع...',
    gpsSuccess: 'تم تحديد موقعك في القدس بنجاح',
    gpsOutOfJerusalem: 'يبدو أن موقعك خارج القدس — اختر حياً أو جامعة من القائمة أدناه.',
    gpsDenied: 'تعذر الوصول للموقع. يمكنك الاختيار يدوياً من القائمة.',
    gpsUnsupported: 'المتصفح لا يدعم GPS. اختر موقعاً من القائمة.',
    searchLocationPlaceholder: 'ابحث عن جامعة أو حي (مثل: جبل المشارف، وسط المدينة)...',
    campusesGroup: 'الجامعات والكليات',
    neighborhoodsGroup: 'أحياء ومراكز القدس',
    step2Title: 'ما هي ميزانيتك للشخص الواحد؟',
    step2Subtitle: 'سنعرض لك الخيارات المناسبة لميزانيتك (الأسعار تقديرية)',
    budgetFree: 'مجاني (₪0)',
    budgetUnlimited: 'بدون حد',
    customBudgetLabel: 'أو حدد ميزانية مخصصة عبر الشريط:',
    upToBudget: 'حتى ₪{amount}',
    currency: '₪',
    step3Title: 'كم من الوقت المتاح لديك؟',
    step3Subtitle: 'نحسب وقت الذهاب والإياب ومدة النشاط + 10 دقائق هامش أمان',
    timeBufferNote: 'كل توصية تشمل 10 دقائق أمان إضافية حتى لا تتأخر',
    step4Title: 'مع من ستذهب؟',
    step4Subtitle: 'نخصص الأماكن لتناسب أجواء مجموعتك',
    allCategories: 'الكل',
    categories: {
      food: 'طعام',
      coffee: 'قهوة',
      desserts: 'حلويات',
      sports: 'رياضة',
      games: 'ألعاب',
      nature: 'طبيعة',
      romantic: 'موعد رومانسي',
      culture: 'ثقافة',
      shopping: 'تسوق',
      studying: 'دراسة',
    },
    socialGroups: {
      alone: { label: 'بمفردي', desc: 'وقت هادئ، مقهى، قراءة أو دراسة' },
      couple: { label: 'ثنائي', desc: 'إطلالات، مقاهٍ، ثقافة ومواعيد جميلة' },
      friends: { label: 'أصدقاء', desc: 'طعام، ألعاب، أسواق وأجواء مرحة' },
      family: { label: 'عائلة', desc: 'حدائق، متاحف وأماكن مريحة للجميع' },
      student_group: { label: 'مجموعة طلاب', desc: 'خيارات اقتصادية وقريبة من الجامعة' },
    },
    travelModes: {
      walk: 'مشي',
      transit: 'مواصلات',
      car: 'سيارة',
    },
    resultsTitle: 'توصيات مخصصة لك في القدس',
    resultsCount: 'تم العثور على {count} نشاط يناسب وقتك وميزانيتك',
    editAnswers: 'تعديل الإجابات',
    listView: 'قائمة',
    mapView: 'خريطة',
    surpriseMe: 'فاجئني!',
    buildItinerary: 'ابنِ لي مساراً',
    hideLikelyClosed: 'إخفاء الأماكن التي يُرجح أنها مغلقة الآن',
    onlyVerifiedDeals: 'خصومات طلاب موثقة فقط',
    sortBestMatch: 'الأكثر ملاءمة',
    sortNearest: 'الأقرب',
    sortCheapest: 'الأقل سعراً',
    weatherLiveTitle: 'الطقس المباشر في القدس',
    weatherUnavailableTitle: 'الطقس المباشر غير متاح الآن — اختر تفضيلك يدوياً',
    weatherPleasantAdvice: 'الطقس لطيف في الخارج — مثالي للحدائق والمشي والإطلالات',
    weatherRainyAdvice: 'الجو ماطر — نعطي أولوية للأماكن الداخلية الدافئة',
    weatherColdAdvice: 'الجو بارد في القدس — الأماكن المغلقة والدافئة مفضلة',
    weatherHotAdvice: 'الجو حار — نعطي أولوية للأماكن المكيفة والمظللة',
    weatherAuto: 'تلقائي',
    weatherIndoor: 'داخلي فقط',
    weatherOutdoor: 'خارجي فقط',
    free: 'مجاني',
    estimatedPrefix: 'تقديري ~',
    distanceKm: '{km} كم',
    travelOneWay: 'الوصول (ذهاب)',
    roundTrip: 'ذهاب وإياب',
    activityDuration: 'مدة النشاط',
    safetyBuffer: 'هامش أمان',
    totalRequired: 'إجمالي الوقت المطلوب',
    remainingFree: 'الوقت المتبقي',
    minutesShort: 'د',
    hoursShort: 'س',
    sourceOsrm: 'مسار OSRM',
    sourceEstimated: 'تقدير مسافة',
    open247: 'مفتوح 24/7',
    likelyOpen: 'مفتوح غالباً (تقديري)',
    likelyClosed: 'مغلق غالباً (تقديري)',
    hoursUnverified: 'ساعات غير مؤكدة',
    indoor: 'داخلي',
    outdoor: 'خارجي',
    indoorOutdoor: 'داخلي وخارجي',
    verifiedStudentDeal: 'خصم طلاب موثق',
    btnNavigate: 'ملاحة',
    btnDetails: 'تفاصيل أكثر',
    btnSave: 'حفظ',
    btnSaved: 'محفوظ',
    btnShare: 'مشاركة',
    copiedToClipboard: 'تم نسخ تفاصيل النشاط والرابط للمشاركة!',
    detailTimeBreakdown: 'تفصيل الوقت الكامل (يشمل 10 دقائق أمان)',
    detailOpeningHours: 'ساعات العمل التقريبية',
    detailReservation: 'الحجز المسبق',
    detailStudentDiscount: 'خصم الطلاب',
    detailNoVerifiedDiscount: 'لا توجد معلومات موثقة عن خصم طلاب — اسأل في المكان مع بطاقة الطالب.',
    detailAddress: 'العنوان',
    detailHonestyDisclaimer: 'ملاحظة: الأسعار وساعات العمل تقديرية ولا تعكس التوفر المباشر. يُنصح بالتحقق قبل التوجه خاصة أيام الجمعة والسبت والعطلات.',
    reservationNone: 'لا حاجة للحجز',
    reservationRecommended: 'يُنصح بالحجز مسبقاً',
    reservationRequired: 'الحجز المسبق مطلوب',
    close: 'إغلاق',
    emptyTitle: 'لم يتم العثور على أنشطة تطابق جميع القيود الحالية',
    emptySubtitle: 'جرّب أحد التعديلات السريعة أدناه لاكتشاف خيارات رائعة:',
    emptySuggestionBudget: 'رفع الميزانية إلى ₪{amount}',
    emptySuggestionTime: 'إضافة {minutes} دقيقة للوقت المتاح',
    emptySuggestionCategory: 'عرض جميع الفئات',
    emptySuggestionClosed: 'عرض الأماكن المغلقة غالباً أيضاً',
    emptyResetFilters: 'إعادة ضبط الفلاتر',
    surpriseTitle: 'مفاجأتنا لك!',
    surpriseSubtitle: 'اخترنا لك نشاطاً يناسب موقعك وميزانيتك ووقتك بدقة',
    surpriseRollAgain: 'اقتراح آخر',
    itineraryTitle: 'مسار شخصي مخصص لوقتك وميزانيتك',
    itinerarySubtitle: 'دمجنا محطات قريبة مع أوقات التنقل والعودة و10 دقائق أمان',
    itineraryEmpty: 'الوقت أو الميزانية الحالية تناسب نشاطاً واحداً — جرّب 90 دقيقة فأكثر لبناء مسار متعدد المحطات.',
    itineraryRegenerate: 'توليد مسار بديل',
    itineraryTotalCost: 'التكلفة التقديرية',
    itineraryTotalTime: 'الوقت الإجمالي',
    itineraryRemaining: 'الوقت المتبقي',
    itineraryReturnLeg: 'العودة لنقطة البداية + 10 دقائق أمان',
    itineraryStartFrom: 'الانطلاق من:',
    itineraryStepTravel: 'التنقل للمحطة (~{min} د)',
    reminderTitle: 'تذكير العودة للمحاضرة / الموعد',
    reminderSubtitle: 'أدخل وقت العودة المطلوب وسنحسب موعد المغادرة مع 10 دقائق أمان',
    reminderClassTimeLabel: 'وقت بداية المحاضرة أو العودة',
    reminderReturnTravelLabel: 'وقت العودة التقديري (بالدقائق)',
    reminderLeaveBy: 'وقت المغادرة الموصى به:',
    reminderCountdown: 'الوقت المتبقي حتى المغادرة',
    reminderTimeToLeave: 'حان وقت العودة إلى محاضرتك!',
    reminderActive: 'تذكير نشط',
    reminderSetBtn: 'تفعيل التذكير',
    reminderClearBtn: 'إلغاء التذكير',
    reminderBufferIncluded: 'يشمل 10 دقائق أمان تلقائياً',
    favoritesTitle: 'الأماكن المحفوظة',
    favoritesEmpty: 'لم تحفظ أي نشاط بعد. اضغط على أيقونة القلب في أي بطاقة لحفظها محلياً.',
    favoritesExploreCta: 'اكتشف أنشطة القدس',
    studentDealsTitle: 'عروض الطلاب والأماكن المجانية',
    studentDealsSubtitle: 'نعرض فقط خصومات الطلاب الرسمية الموثقة إلى جانب الأماكن المجانية بالكامل.',
    studentDealsHonestyNote: 'لا نعرض خصومات وهمية. يُرجى إبراز بطاقة طالب سارية والتحقق من السعر الحالي.',
    daysOfWeek: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
    closedLabel: 'مغلق',
    footerDisclaimer: 'JERU GO • الأسعار وساعات العمل تقديرية وليست توفراً مباشراً. أوقات التنقل من OSRM عند توفره أو تقدير مسافة حضري.',
    mapYourLocation: 'نقطة انطلاقك',
    mapOpenDetails: 'التفاصيل',
  },
  en: {
    appName: 'JERU GO',
    tagline: 'Jerusalem at your pace',
    heroTitle: 'Jerusalem at Your Pace',
    heroSubtitle: 'Got free time? We’ll find the right thing to do right now',
    heroCta: 'Let’s Start',
    heroSecondaryCta: 'Student Deals',
    heroBadge: 'Built for Jerusalem students & young adults • No signup',
    heroStatsPlaces: '40+ real Jerusalem spots',
    heroStatsNoSignup: 'No registration required',
    heroStatsSmartTime: 'Round-trip travel + 10m safety buffer',
    howItWorksTitle: 'How it works in 4 quick steps',
    howSteps: [
      { title: 'Current location', desc: 'Use GPS or pick a Jerusalem campus or neighborhood' },
      { title: 'Budget per person', desc: 'Free to unlimited, plus a custom budget slider' },
      { title: 'Available time', desc: 'We factor round-trip travel + a 10-min safety buffer' },
      { title: 'Who you’re with', desc: 'Solo, couple, friends, family, or student group' },
    ],
    navHome: 'Home',
    navDiscover: 'Recommendations',
    navFavorites: 'Favorites',
    navStudentDeals: 'Student Deals',
    navReminder: 'Class Reminder',
    themeLight: 'Light mode',
    themeDark: 'Dark mode',
    stepOf: 'Step {current} of {total}',
    back: 'Back',
    next: 'Next',
    seeResults: 'Find My Activities',
    step1Title: 'Where are you starting from?',
    step1Subtitle: 'Detect your GPS location or pick a Jerusalem campus or neighborhood',
    detectGps: 'Detect My GPS Location',
    detectingGps: 'Locating...',
    gpsSuccess: 'GPS location detected in Jerusalem',
    gpsOutOfJerusalem: 'Your GPS appears outside Jerusalem — pick a campus or neighborhood below to explore.',
    gpsDenied: 'Location permission declined. Choose a campus or neighborhood from the list.',
    gpsUnsupported: 'GPS is unavailable in this browser. Pick a location from the list.',
    searchLocationPlaceholder: 'Search campus or neighborhood (e.g., Mount Scopus, Bezalel, Rehavia)...',
    campusesGroup: 'University Campuses & Colleges',
    neighborhoodsGroup: 'Jerusalem Neighborhoods & Hubs',
    step2Title: 'What’s your budget per person?',
    step2Subtitle: 'We filter activities that fit your wallet (prices are estimates)',
    budgetFree: 'Free (₪0)',
    budgetUnlimited: 'Unlimited',
    customBudgetLabel: 'Or fine-tune your custom budget:',
    upToBudget: 'Up to ₪{amount}',
    currency: '₪',
    step3Title: 'How much free time do you have?',
    step3Subtitle: 'We calculate round-trip travel, activity duration + a 10-minute safety buffer',
    timeBufferNote: 'Every recommendation includes a 10-minute return buffer so you’re never late',
    step4Title: 'Who are you going with?',
    step4Subtitle: 'We tailor places and atmosphere to your exact group',
    allCategories: 'All',
    categories: {
      food: 'Food',
      coffee: 'Coffee',
      desserts: 'Desserts',
      sports: 'Sports',
      games: 'Games',
      nature: 'Nature',
      romantic: 'Romantic Dates',
      culture: 'Culture',
      shopping: 'Shopping',
      studying: 'Studying',
    },
    socialGroups: {
      alone: { label: 'Alone', desc: 'Quiet cafes, solo walks, reading & study' },
      couple: { label: 'Couple', desc: 'Viewpoints, cozy cafes, culture & dates' },
      friends: { label: 'Friends', desc: 'Shuk bites, games, sports & social hangouts' },
      family: { label: 'Family', desc: 'Parks, museums & welcoming spots' },
      student_group: { label: 'Student Group', desc: 'Budget-friendly, campus-near & social' },
    },
    travelModes: {
      walk: 'Walking',
      transit: 'Transit',
      car: 'Driving',
    },
    resultsTitle: 'Personalized Jerusalem Picks',
    resultsCount: '{count} activities fit your time, budget & group',
    editAnswers: 'Edit Answers',
    listView: 'List',
    mapView: 'Map',
    surpriseMe: 'Surprise Me!',
    buildItinerary: 'Build Itinerary',
    hideLikelyClosed: 'Hide places likely closed right now',
    onlyVerifiedDeals: 'Verified student deals only',
    sortBestMatch: 'Best Match',
    sortNearest: 'Nearest',
    sortCheapest: 'Lowest Cost',
    weatherLiveTitle: 'Live Jerusalem Weather',
    weatherUnavailableTitle: 'Live weather unavailable — choose indoor/outdoor preference',
    weatherPleasantAdvice: 'Pleasant outdoor weather — great for parks, trails & viewpoints',
    weatherRainyAdvice: 'Rainy outside — prioritizing cozy indoor spots',
    weatherColdAdvice: 'Chilly in Jerusalem — prioritizing warm indoor spaces',
    weatherHotAdvice: 'Hot outside — prioritizing shaded & air-conditioned places',
    weatherAuto: 'Auto',
    weatherIndoor: 'Indoor only',
    weatherOutdoor: 'Outdoor only',
    free: 'Free',
    estimatedPrefix: 'Est. ~',
    distanceKm: '{km} km',
    travelOneWay: 'Travel (one way)',
    roundTrip: 'Round-trip',
    activityDuration: 'Activity',
    safetyBuffer: 'Safety buffer',
    totalRequired: 'Total required',
    remainingFree: 'Free time left',
    minutesShort: 'min',
    hoursShort: 'hr',
    sourceOsrm: 'OSRM route',
    sourceEstimated: 'Estimated travel',
    open247: 'Open 24/7',
    likelyOpen: 'Likely open (est.)',
    likelyClosed: 'Likely closed (est.)',
    hoursUnverified: 'Unverified hours',
    indoor: 'Indoor',
    outdoor: 'Outdoor',
    indoorOutdoor: 'Indoor & Outdoor',
    verifiedStudentDeal: 'Verified Student Deal',
    btnNavigate: 'Navigate',
    btnDetails: 'More Info',
    btnSave: 'Save',
    btnSaved: 'Saved',
    btnShare: 'Share',
    copiedToClipboard: 'Activity summary & map link copied to clipboard!',
    detailTimeBreakdown: 'Full Time Breakdown (includes 10-min safety buffer)',
    detailOpeningHours: 'Approximate Opening Hours',
    detailReservation: 'Reservations',
    detailStudentDiscount: 'Student Discount',
    detailNoVerifiedDiscount: 'No verified student discount on file — ask on site with your student ID.',
    detailAddress: 'Address',
    detailHonestyDisclaimer: 'Note: Prices and opening hours are estimates and do not represent live availability. Please confirm directly before heading out, especially on Fridays, Shabbat, and holidays.',
    reservationNone: 'No reservation needed',
    reservationRecommended: 'Reservation recommended',
    reservationRequired: 'Advance reservation required',
    close: 'Close',
    emptyTitle: 'No activities fit every current constraint',
    emptySubtitle: 'Try one of these quick adjustments to unlock nearby Jerusalem options:',
    emptySuggestionBudget: 'Raise budget to ₪{amount}',
    emptySuggestionTime: 'Add +{minutes} min to available time',
    emptySuggestionCategory: 'Show all categories',
    emptySuggestionClosed: 'Include places that may be closed now',
    emptyResetFilters: 'Reset filters',
    surpriseTitle: 'Your Jerusalem Surprise!',
    surpriseSubtitle: 'Picked just for your current location, budget, and free time',
    surpriseRollAgain: 'Roll Another',
    itineraryTitle: 'Personalized Mini-Itinerary',
    itinerarySubtitle: 'Nearby stops chained together with transfer times, return travel, and a 10-min safety buffer',
    itineraryEmpty: 'Your current time or budget fits a single stop best — try 90+ minutes to generate a multi-stop itinerary.',
    itineraryRegenerate: 'Shuffle Route',
    itineraryTotalCost: 'Estimated total cost',
    itineraryTotalTime: 'Total itinerary time',
    itineraryRemaining: 'Time to spare',
    itineraryReturnLeg: 'Return to start + 10m buffer',
    itineraryStartFrom: 'Starting from:',
    itineraryStepTravel: 'Travel to next stop (~{min} min)',
    reminderTitle: 'Return-to-Class Reminder',
    reminderSubtitle: 'Set when you need to be back — we’ll count down to your exact departure time with a 10-min buffer',
    reminderClassTimeLabel: 'Class or return deadline time',
    reminderReturnTravelLabel: 'Estimated travel time back (minutes)',
    reminderLeaveBy: 'Recommended departure time:',
    reminderCountdown: 'Time until you should head back',
    reminderTimeToLeave: 'Time to head back to class!',
    reminderActive: 'Reminder active',
    reminderSetBtn: 'Start Reminder',
    reminderClearBtn: 'Clear Reminder',
    reminderBufferIncluded: 'Includes automatic 10-min safety buffer',
    favoritesTitle: 'Saved Favorites',
    favoritesEmpty: 'You haven’t saved any spots yet. Tap the heart button on any activity card to save it locally.',
    favoritesExploreCta: 'Explore Jerusalem Activities',
    studentDealsTitle: 'Student Deals & Free Spots',
    studentDealsSubtitle: 'Featuring only verified official student discounts alongside completely free Jerusalem spaces.',
    studentDealsHonestyNote: 'We never invent fake discounts. Bring a valid student ID and confirm current rates at the venue.',
    daysOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    closedLabel: 'Closed',
    footerDisclaimer: 'JERU GO • Prices and opening hours are local estimates, never fake live availability. Travel times use OSRM routing when available or clearly labeled urban distance estimates.',
    mapYourLocation: 'Your starting point',
    mapOpenDetails: 'Details',
  },
};

export function formatDuration(minutes: number, lang: Language): string {
  const t = translations[lang];
  if (minutes < 60) {
    return `${minutes} ${t.minutesShort}`;
  }
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (lang === 'he') {
    if (mins === 0) return hrs === 1 ? 'שעה' : hrs === 2 ? 'שעתיים' : `${hrs} שעות`;
    if (hrs === 1 && mins === 30) return 'שעה וחצי';
    return `${hrs} ש' ו-${mins} דק'`;
  }
  if (lang === 'ar') {
    if (mins === 0) return hrs === 1 ? 'ساعة' : hrs === 2 ? 'ساعتان' : `${hrs} ساعات`;
    if (hrs === 1 && mins === 30) return 'ساعة ونصف';
    return `${hrs} س ${mins} د`;
  }
  if (mins === 0) return hrs === 1 ? '1 hr' : `${hrs} hrs`;
  return `${hrs}h ${mins}m`;
}

export function interpolate(template: string, vars: Record<string, string | number>): string {
  return Object.entries(vars).reduce(
    (acc, [key, val]) => acc.replace(new RegExp(`\\{${key}\\}`, 'g'), String(val)),
    template
  );
}
