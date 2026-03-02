export type Language = 'en' | 'ur' | 'ar' | 'hi';

export interface Translation {
  nav: {
    home: string;
    plans: string;
    about: string;
    contact: string;
    login: string;
    signup: string;
    dashboard: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta: string;
  };
  stats: {
    totalDeposited: string;
    totalWithdrawn: string;
    activeUsers: string;
    daysOnline: string;
  };
  plans: {
    title: string;
    starter: string;
    pro: string;
    vip: string;
    daily: string;
    min: string;
    max: string;
    investNow: string;
  };
  calculator: {
    title: string;
    amount: string;
    result: string;
    calculate: string;
  };
  features: {
    title: string;
    security: string;
    securityDesc: string;
    instant: string;
    instantDesc: string;
    support: string;
    supportDesc: string;
  };
  auth: {
    loginTitle: string;
    email: string;
    password: string;
    loginBtn: string;
    noAccount: string;
    adminRole: string;
    userRole: string;
    successMsg: string;
    errorMsg: string;
  };
}

export const translations: Record<Language, Translation> = {
  en: {
    nav: { home: 'Home', plans: 'Plans', about: 'About', contact: 'Contact', login: 'Login', signup: 'Sign Up', dashboard: 'Dashboard' },
    hero: { title: 'Maximize Your Wealth with Global Trust Cash', subtitle: 'The most reliable high-yield investment platform for the modern investor.', cta: 'Start Investing' },
    stats: { totalDeposited: 'Total Deposited', totalWithdrawn: 'Total Withdrawn', activeUsers: 'Active Users', daysOnline: 'Days Online' },
    plans: { title: 'Investment Plans', starter: 'Starter Plan', pro: 'Professional Plan', vip: 'VIP Plan', daily: 'Daily Profit', min: 'Min Deposit', max: 'Max Deposit', investNow: 'Invest Now' },
    calculator: { title: 'Profit Calculator', amount: 'Investment Amount', result: 'Total Return', calculate: 'Calculate' },
    features: { title: 'Why Choose Us?', security: 'High Security', securityDesc: 'Your funds are protected by industry-leading encryption.', instant: 'Instant Payouts', instantDesc: 'Withdraw your profits anytime with zero delay.', support: '24/7 Support', supportDesc: 'Our team is always here to help you succeed.' },
    auth: { loginTitle: 'Account Login', email: 'Email Address', password: 'Password', loginBtn: 'Sign In', noAccount: "Don't have an account?", adminRole: 'Admin Access', userRole: 'User Access', successMsg: 'Login Successful! Redirecting to dashboard...', errorMsg: 'Invalid credentials. Please try again.' },
  },
  ur: {
    nav: { home: 'ہوم', plans: 'منصوبے', about: 'ہمارے بارے میں', contact: 'رابطہ', login: 'لاگ ان', signup: 'سائن اپ', dashboard: 'ڈیش بورڈ' },
    hero: { title: 'گلوبل ٹرسٹ کیش کے ساتھ اپنی دولت میں اضافہ کریں', subtitle: 'جدید سرمایہ کار کے لیے سب سے زیادہ قابل اعتماد ہائی ییلڈ پلیٹ فارم۔', cta: 'سرمایہ کاری شروع کریں' },
    stats: { totalDeposited: 'کل جمع شدہ', totalWithdrawn: 'کل نکلوائی گئی', activeUsers: 'فعال صارفین', daysOnline: 'آن لائن دن' },
    plans: { title: 'سرمایہ کاری کے منصوبے', starter: 'اسٹارٹر پلان', pro: 'پروفیشنل پلان', vip: 'وی آئی پی پلان', daily: 'روزانہ منافع', min: 'کم از کم جمع', max: 'زیادہ سے زیادہ جمع', investNow: 'ابھی سرمایہ کاری کریں' },
    calculator: { title: 'منافع کا کیلکولیٹر', amount: 'سرمایہ کاری کی رقم', result: 'کل واپسی', calculate: 'حساب لگائیں' },
    features: { title: 'ہمیں کیوں منتخب کریں؟', security: 'اعلیٰ سیکیورٹی', securityDesc: 'آپ کے فنڈز انڈسٹری کی معروف انکرپشن سے محفوظ ہیں۔', instant: 'فوری ادائیگیاں', instantDesc: 'کسی بھی وقت بغیر کسی تاخیر کے اپنا منافع نکلوائیں۔', support: '24/7 سپورٹ', supportDesc: 'ہماری ٹیم آپ کی کامیابی کے لیے ہمیشہ موجود ہے۔' },
    auth: { loginTitle: 'اکاؤنٹ لاگ ان', email: 'ای میل ایڈریس', password: 'پاس ورڈ', loginBtn: 'سائن ان', noAccount: 'اکاؤنٹ نہیں ہے؟', adminRole: 'ایڈمن رسائی', userRole: 'صارف کی رسائی', successMsg: 'لاگ ان کامیاب! ڈیش بورڈ پر منتقل ہو رہا ہے...', errorMsg: 'غلط معلومات۔ براہ کرم دوبارہ کوشش کریں۔' },
  },
  ar: {
    nav: { home: 'الرئيسية', plans: 'الخطط', about: 'حول', contact: 'اتصل', login: 'تسجيل الدخول', signup: 'اشتراك', dashboard: 'لوحة التحكم' },
    hero: { title: 'ضاعف ثروتك مع جلوبال ٹرسٹ کیش', subtitle: 'منصة الاستثمار عالية العائد الأكثر موثوقية للمستثمر الحديث.', cta: 'ابدأ الاستثمار' },
    stats: { totalDeposited: 'إجمالي المودع', totalWithdrawn: 'إجمالي المسحوب', activeUsers: 'المستخدمين النشطين', daysOnline: 'أيام أونلاين' },
    plans: { title: 'خطط الاستثمار', starter: 'خطة المبتدئين', pro: 'الخطة الاحترافية', vip: 'خطة كبار الشخصيات', daily: 'الربح اليومي', min: 'الحد الأدنى للإيداع', max: 'الحد الأقصى للإيداع', investNow: 'استثمر الآن' },
    calculator: { title: 'حاسبة الأرباح', amount: 'مبلغ الاستثمار', result: 'إجمالي العائد', calculate: 'احسب' },
    features: { title: 'لماذا تختارنا؟', security: 'أمان عالي', securityDesc: 'أموالك محمية بأحدث تقنيات التشفير.', instant: 'دفعات فورية', instantDesc: 'اسحب أرباحك في أي وقت دون أي تأخير.', support: 'دعم 24/7', supportDesc: 'فريقنا موجود دائماً لمساعدتك على النجاح.' },
    auth: { loginTitle: 'تسجيل الدخول', email: 'البريد الإلكتروني', password: 'كلمة المرور', loginBtn: 'دخول', noAccount: 'ليس لديك حساب؟', adminRole: 'دخول المسؤول', userRole: 'دخول المستخدم', successMsg: 'تم تسجيل الدخول بنجاح! جاري التحويل...', errorMsg: 'بيانات غير صحيحة. حاول مرة أخرى.' },
  },
  hi: {
    nav: { home: 'होम', plans: 'योजनाएं', about: 'हमारे बारे में', contact: 'संपर्क', login: 'लॉगिन', signup: 'साइन अप', dashboard: 'डैशबोर्ड' },
    hero: { title: 'ग्लोबल ट्रस्ट कैश के साथ अपनी संपत्ति बढ़ाएं', subtitle: 'आधुनिक निवेशक के लिए सबसे विश्वसनीय उच्च-लाभ निवेश मंच।', cta: 'निवेश शुरू करें' },
    stats: { totalDeposited: 'कुल जमा', totalWithdrawn: 'कुल निकासी', activeUsers: 'सक्रिय उपयोगकर्ता', daysOnline: 'ऑनलाइन दिन' },
    plans: { title: 'निवेश योजनाएं', starter: 'स्टार्टर योजना', pro: 'प्रोफیشنل योजना', vip: 'वीआईपी योजना', daily: 'दैनिक लाभ', min: 'न्यूनतम जमा', max: 'अधिकतम जमा', investNow: 'अभी निवेश करें' },
    calculator: { title: 'लाभ कैलकुलेटर', amount: 'निवेश राशि', result: 'कुल रिटर्न', calculate: 'गणना करें' },
    features: { title: 'हमें क्यों चुनें?', security: 'उच्च सुरक्षा', securityDesc: 'आपकी धनराशि उद्योग-अग्रणी एन्क्रिप्शन द्वारा सुरक्षित है।', instant: 'त्वरित भुगतान', instantDesc: 'बिना किसी देरी के कभी भी अपना लाभ निकालें।', support: '24/7 सहायता', supportDesc: 'हमारी टीम आपकी सफलता में मदद के लिए हमेशा मौजूद है।' },
    auth: { loginTitle: 'खाता लॉगिन', email: 'ईमेल पता', password: 'पासवर्ड', loginBtn: 'साइन इन', noAccount: 'खाता नहीं है?', adminRole: 'एडमिन एक्सेस', userRole: 'यूजर एक्सेस', successMsg: 'लॉगिन सफल! डैशबोर्ड पर रीडायरेक्ट हो रहा है...', errorMsg: 'अमान्य क्रेडेंशियल। कृपया पुनः प्रयास करें।' },
  },
};
