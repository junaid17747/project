import { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'hi' | 'mr' | 'ta' | 'te' | 'kn' | 'bn' | 'pa' | 'gu';

export interface LanguageOption {
  code: Language;
  name: string;
  nativeName: string;
  flag: string;
}

export const languageOptions: LanguageOption[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिंदी', flag: '🇮🇳' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी', flag: '🇮🇳' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', flag: '🇮🇳' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', flag: '🇮🇳' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', flag: '🇮🇳' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', flag: '🇮🇳' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', flag: '🇮🇳' },
];

export type TranslationKey =
  | 'dashboard' | 'reportIssue' | 'myIssues' | 'notifications' | 'settings' | 'logout'
  | 'availableTasks' | 'myTasks' | 'activity' | 'welcome' | 'searchIssues' | 'searchTasks'
  | 'viewDetails' | 'acceptTask' | 'rejectTask' | 'markComplete' | 'submitProof'
  | 'localityIssues' | 'confirmIssue' | 'issueReported' | 'liveTracking' | 'language'
  | 'reportNewIssue' | 'title' | 'description' | 'location' | 'category' | 'urgency'
  | 'submit' | 'cancel' | 'high' | 'medium' | 'low' | 'pending' | 'assigned' | 'completed'
  | 'nearbyIssues' | 'communityConfirm' | 'yesConfirm' | 'alreadyConfirmed' | 'confirmations'
  | 'noTasksAvailable' | 'tasksNearYou' | 'mapView' | 'listView'
  | 'incomingIssues' | 'taskManagement' | 'volunteers' | 'analytics';

type Translations = Record<TranslationKey, string>;

const translations: Record<Language, Translations> = {
  en: {
    dashboard: 'Dashboard', reportIssue: 'Report Issue', myIssues: 'My Issues',
    notifications: 'Notifications', settings: 'Settings', logout: 'Logout',
    availableTasks: 'Available Tasks', myTasks: 'My Tasks', activity: 'Activity',
    welcome: 'Welcome Back!', searchIssues: 'Search issues...', searchTasks: 'Search tasks...',
    viewDetails: 'View Details', acceptTask: 'Accept Task', rejectTask: 'Reject',
    markComplete: 'Mark Complete', submitProof: 'Submit Proof',
    localityIssues: 'Community Issues', confirmIssue: 'Confirm this issue exists',
    issueReported: 'Issue Reported', liveTracking: 'Live Tracking', language: 'Language',
    reportNewIssue: 'Report New Issue', title: 'Title', description: 'Description',
    location: 'Location', category: 'Category', urgency: 'Urgency',
    submit: 'Submit', cancel: 'Cancel', high: 'High', medium: 'Medium', low: 'Low',
    pending: 'Pending', assigned: 'Assigned', completed: 'Completed',
    nearbyIssues: 'Nearby Issues', communityConfirm: 'Do you see this issue in your area?',
    yesConfirm: '✓ Yes, I see this', alreadyConfirmed: '✓ Confirmed',
    confirmations: 'confirmations', noTasksAvailable: 'No available tasks at the moment',
    tasksNearYou: 'Tasks Near You', mapView: 'Map View', listView: 'List View',
    incomingIssues: 'Incoming Issues', taskManagement: 'Task Management',
    volunteers: 'Volunteers', analytics: 'Analytics',
  },
  hi: {
    dashboard: 'डैशबोर्ड', reportIssue: 'समस्या रिपोर्ट करें', myIssues: 'मेरी समस्याएं',
    notifications: 'सूचनाएं', settings: 'सेटिंग्स', logout: 'लॉग आउट',
    availableTasks: 'उपलब्ध कार्य', myTasks: 'मेरे कार्य', activity: 'गतिविधि',
    welcome: 'वापसी पर स्वागत!', searchIssues: 'समस्याएं खोजें...', searchTasks: 'कार्य खोजें...',
    viewDetails: 'विवरण देखें', acceptTask: 'कार्य स्वीकार करें', rejectTask: 'अस्वीकार करें',
    markComplete: 'पूर्ण करें', submitProof: 'प्रमाण जमा करें',
    localityIssues: 'सामुदायिक समस्याएं', confirmIssue: 'इस समस्या की पुष्टि करें',
    issueReported: 'समस्या रिपोर्ट की गई', liveTracking: 'लाइव ट्रैकिंग', language: 'भाषा',
    reportNewIssue: 'नई समस्या रिपोर्ट करें', title: 'शीर्षक', description: 'विवरण',
    location: 'स्थान', category: 'श्रेणी', urgency: 'तात्कालिकता',
    submit: 'जमा करें', cancel: 'रद्द करें', high: 'उच्च', medium: 'मध्यम', low: 'निम्न',
    pending: 'लंबित', assigned: 'सौंपा गया', completed: 'पूर्ण',
    nearbyIssues: 'पास की समस्याएं', communityConfirm: 'क्या आप अपने क्षेत्र में यह समस्या देखते हैं?',
    yesConfirm: '✓ हां, मैं देख रहा हूं', alreadyConfirmed: '✓ पुष्टि की गई',
    confirmations: 'पुष्टियां', noTasksAvailable: 'अभी कोई उपलब्ध कार्य नहीं',
    tasksNearYou: 'आपके पास के कार्य', mapView: 'मानचित्र दृश्य', listView: 'सूची दृश्य',
    incomingIssues: 'आने वाली समस्याएं', taskManagement: 'कार्य प्रबंधन',
    volunteers: 'स्वयंसेवक', analytics: 'विश्लेषण',
  },
  mr: {
    dashboard: 'डॅशबोर्ड', reportIssue: 'समस्या नोंदवा', myIssues: 'माझ्या समस्या',
    notifications: 'सूचना', settings: 'सेटिंग्ज', logout: 'लॉग आउट',
    availableTasks: 'उपलब्ध कार्ये', myTasks: 'माझी कार्ये', activity: 'क्रियाकलाप',
    welcome: 'परत स्वागत!', searchIssues: 'समस्या शोधा...', searchTasks: 'कार्ये शोधा...',
    viewDetails: 'तपशील पहा', acceptTask: 'कार्य स्वीकारा', rejectTask: 'नाकारा',
    markComplete: 'पूर्ण करा', submitProof: 'पुरावा सादर करा',
    localityIssues: 'सामुदायिक समस्या', confirmIssue: 'या समस्येची पुष्टी करा',
    issueReported: 'समस्या नोंदवली', liveTracking: 'थेट ट्रॅकिंग', language: 'भाषा',
    reportNewIssue: 'नवीन समस्या नोंदवा', title: 'शीर्षक', description: 'वर्णन',
    location: 'स्थान', category: 'श्रेणी', urgency: 'तातडी',
    submit: 'सादर करा', cancel: 'रद्द करा', high: 'उच्च', medium: 'मध्यम', low: 'कमी',
    pending: 'प्रलंबित', assigned: 'नियुक्त', completed: 'पूर्ण',
    nearbyIssues: 'जवळच्या समस्या', communityConfirm: 'तुम्हाला तुमच्या परिसरात ही समस्या दिसते का?',
    yesConfirm: '✓ हो, मला दिसते', alreadyConfirmed: '✓ पुष्टी केली',
    confirmations: 'पुष्टी', noTasksAvailable: 'सध्या कोणतीही कार्ये उपलब्ध नाहीत',
    tasksNearYou: 'तुमच्या जवळची कार्ये', mapView: 'नकाशा दृश्य', listView: 'यादी दृश्य',
    incomingIssues: 'येणार्‍या समस्या', taskManagement: 'कार्य व्यवस्थापन',
    volunteers: 'स्वयंसेवक', analytics: 'विश्लेषण',
  },
  ta: {
    dashboard: 'டாஷ்போர்டு', reportIssue: 'சிக்கல் அறிக்கை', myIssues: 'என் சிக்கல்கள்',
    notifications: 'அறிவிப்புகள்', settings: 'அமைப்புகள்', logout: 'வெளியேறு',
    availableTasks: 'கிடைக்கும் பணிகள்', myTasks: 'என் பணிகள்', activity: 'செயல்பாடு',
    welcome: 'மீண்டும் வரவேற்கிறோம்!', searchIssues: 'சிக்கல்களை தேடுங்கள்...', searchTasks: 'பணிகளை தேடுங்கள்...',
    viewDetails: 'விவரங்கள் பார்க்க', acceptTask: 'பணியை ஏற்கவும்', rejectTask: 'நிராகரி',
    markComplete: 'முடிந்தது', submitProof: 'சான்று சமர்ப்பி',
    localityIssues: 'சமூக சிக்கல்கள்', confirmIssue: 'இந்த சிக்கலை உறுதிப்படுத்துங்கள்',
    issueReported: 'சிக்கல் அறிக்கையிடப்பட்டது', liveTracking: 'நேரடி கண்காணிப்பு', language: 'மொழி',
    reportNewIssue: 'புதிய சிக்கல் அறிக்கை', title: 'தலைப்பு', description: 'விளக்கம்',
    location: 'இடம்', category: 'வகை', urgency: 'அவசரம்',
    submit: 'சமர்ப்பி', cancel: 'ரத்து செய்', high: 'அதிகம்', medium: 'நடுத்தரம்', low: 'குறைவு',
    pending: 'நிலுவை', assigned: 'ஒதுக்கப்பட்டது', completed: 'முடிந்தது',
    nearbyIssues: 'அருகில் உள்ள சிக்கல்கள்', communityConfirm: 'உங்கள் பகுதியில் இந்த சிக்கல் உள்ளதா?',
    yesConfirm: '✓ ஆம், நான் காண்கிறேன்', alreadyConfirmed: '✓ உறுதிப்படுத்தப்பட்டது',
    confirmations: 'உறுதிப்படுத்தல்கள்', noTasksAvailable: 'தற்போது பணிகள் இல்லை',
    tasksNearYou: 'உங்களுக்கு அருகில் பணிகள்', mapView: 'வரைபட பார்வை', listView: 'பட்டியல் பார்வை',
    incomingIssues: 'வரும் சிக்கல்கள்', taskManagement: 'பணி மேலாண்மை',
    volunteers: 'தன்னார்வலர்கள்', analytics: 'பகுப்பாய்வு',
  },
  te: {
    dashboard: 'డాష్‌బోర్డ్', reportIssue: 'సమస్య నివేదించు', myIssues: 'నా సమస్యలు',
    notifications: 'నోటిఫికేషన్లు', settings: 'సెట్టింగులు', logout: 'లాగ్ అవుట్',
    availableTasks: 'అందుబాటులో పనులు', myTasks: 'నా పనులు', activity: 'కార్యకలాపాలు',
    welcome: 'తిరిగి స్వాగతం!', searchIssues: 'సమస్యలు వెతకండి...', searchTasks: 'పనులు వెతకండి...',
    viewDetails: 'వివరాలు చూడండి', acceptTask: 'పని స్వీకరించు', rejectTask: 'తిరస్కరించు',
    markComplete: 'పూర్తయింది', submitProof: 'రుజువు సమర్పించు',
    localityIssues: 'సామాజిక సమస్యలు', confirmIssue: 'ఈ సమస్యను నిర్ధారించు',
    issueReported: 'సమస్య నివేదించబడింది', liveTracking: 'లైవ్ ట్రాకింగ్', language: 'భాష',
    reportNewIssue: 'కొత్త సమస్య నివేదించు', title: 'శీర్షిక', description: 'వివరణ',
    location: 'స్థానం', category: 'వర్గం', urgency: 'అత్యవసరత',
    submit: 'సమర్పించు', cancel: 'రద్దు చేయి', high: 'అధిక', medium: 'మధ్యమ', low: 'తక్కువ',
    pending: 'పెండింగ్', assigned: 'నియమించబడింది', completed: 'పూర్తయింది',
    nearbyIssues: 'సమీప సమస్యలు', communityConfirm: 'మీ ప్రాంతంలో ఈ సమస్య ఉందా?',
    yesConfirm: '✓ అవును, చూస్తున్నాను', alreadyConfirmed: '✓ నిర్ధారించబడింది',
    confirmations: 'నిర్ధారణలు', noTasksAvailable: 'ప్రస్తుతం పనులు లేవు',
    tasksNearYou: 'మీకు దగ్గర పనులు', mapView: 'మ్యాప్ వీక్షణ', listView: 'జాబితా వీక్షణ',
    incomingIssues: 'ఇన్‌కమింగ్ సమస్యలు', taskManagement: 'టాస్క్ మేనేజ్‌మెంట్',
    volunteers: 'స్వచ్ఛంద సేవకులు', analytics: 'విశ్లేషణలు',
  },
  kn: {
    dashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್', reportIssue: 'ಸಮಸ್ಯೆ ವರದಿ ಮಾಡಿ', myIssues: 'ನನ್ನ ಸಮಸ್ಯೆಗಳು',
    notifications: 'ಅಧಿಸೂಚನೆಗಳು', settings: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು', logout: 'ಲಾಗ್ ಔಟ್',
    availableTasks: 'ಲಭ್ಯ ಕಾರ್ಯಗಳು', myTasks: 'ನನ್ನ ಕಾರ್ಯಗಳು', activity: 'ಚಟುವಟಿಕೆ',
    welcome: 'ಮರಳಿ ಸ್ವಾಗತ!', searchIssues: 'ಸಮಸ್ಯೆಗಳನ್ನು ಹುಡುಕಿ...', searchTasks: 'ಕಾರ್ಯಗಳನ್ನು ಹುಡುಕಿ...',
    viewDetails: 'ವಿವರಗಳನ್ನು ನೋಡಿ', acceptTask: 'ಕಾರ್ಯ ಸ್ವೀಕರಿಸಿ', rejectTask: 'ತಿರಸ್ಕರಿಸಿ',
    markComplete: 'ಪೂರ್ಣಗೊಂಡಿದೆ', submitProof: 'ಪ್ರಮಾಣ ಸಲ್ಲಿಸಿ',
    localityIssues: 'ಸಮುದಾಯ ಸಮಸ್ಯೆಗಳು', confirmIssue: 'ಈ ಸಮಸ್ಯೆಯನ್ನು ದೃಢೀಕರಿಸಿ',
    issueReported: 'ಸಮಸ್ಯೆ ವರದಿಯಾಗಿದೆ', liveTracking: 'ಲೈವ್ ಟ್ರ್ಯಾಕಿಂಗ್', language: 'ಭಾಷೆ',
    reportNewIssue: 'ಹೊಸ ಸಮಸ್ಯೆ ವರದಿ ಮಾಡಿ', title: 'ಶೀರ್ಷಿಕೆ', description: 'ವಿವರಣೆ',
    location: 'ಸ್ಥಳ', category: 'ವರ್ಗ', urgency: 'ತುರ್ತು',
    submit: 'ಸಲ್ಲಿಸಿ', cancel: 'ರದ್ದು ಮಾಡಿ', high: 'ಹೆಚ್ಚು', medium: 'ಮಧ್ಯಮ', low: 'ಕಡಿಮೆ',
    pending: 'ಬಾಕಿ', assigned: 'ನಿಯೋಜಿಸಲಾಗಿದೆ', completed: 'ಪೂರ್ಣಗೊಂಡಿದೆ',
    nearbyIssues: 'ಸಮೀಪದ ಸಮಸ್ಯೆಗಳು', communityConfirm: 'ನಿಮ್ಮ ಪ್ರದೇಶದಲ್ಲಿ ಈ ಸಮಸ್ಯೆ ಇದೆಯೇ?',
    yesConfirm: '✓ ಹೌದು, ನೋಡುತ್ತಿದ್ದೇನೆ', alreadyConfirmed: '✓ ದೃಢೀಕರಿಸಲಾಗಿದೆ',
    confirmations: 'ದೃಢೀಕರಣಗಳು', noTasksAvailable: 'ಪ್ರಸ್ತುತ ಕಾರ್ಯಗಳಿಲ್ಲ',
    tasksNearYou: 'ನಿಮ್ಮ ಬಳಿ ಕಾರ್ಯಗಳು', mapView: 'ನಕ್ಷೆ ನೋಟ', listView: 'ಪಟ್ಟಿ ನೋಟ',
    incomingIssues: 'ಒಳಬರುವ ಸಮಸ್ಯೆಗಳು', taskManagement: 'ಕಾರ್ಯ ನಿರ್ವಹಣೆ',
    volunteers: 'ಸ್ವಯಂಸೇವಕರು', analytics: 'ವಿಶ್ಲೇಷಣೆ',
  },
  bn: {
    dashboard: 'ড্যাশবোর্ড', reportIssue: 'সমস্যা রিপোর্ট', myIssues: 'আমার সমস্যা',
    notifications: 'বিজ্ঞপ্তি', settings: 'সেটিংস', logout: 'লগ আউট',
    availableTasks: 'উপলব্ধ কাজ', myTasks: 'আমার কাজ', activity: 'কার্যকলাপ',
    welcome: 'ফিরে আসুন!', searchIssues: 'সমস্যা খুঁজুন...', searchTasks: 'কাজ খুঁজুন...',
    viewDetails: 'বিস্তারিত দেখুন', acceptTask: 'কাজ গ্রহণ করুন', rejectTask: 'প্রত্যাখ্যান',
    markComplete: 'সম্পূর্ণ করুন', submitProof: 'প্রমাণ জমা দিন',
    localityIssues: 'সম্প্রদায়ের সমস্যা', confirmIssue: 'এই সমস্যা নিশ্চিত করুন',
    issueReported: 'সমস্যা রিপোর্ট হয়েছে', liveTracking: 'লাইভ ট্র্যাকিং', language: 'ভাষা',
    reportNewIssue: 'নতুন সমস্যা রিপোর্ট', title: 'শিরোনাম', description: 'বিবরণ',
    location: 'অবস্থান', category: 'বিভাগ', urgency: 'জরুরিত্ব',
    submit: 'জমা দিন', cancel: 'বাতিল', high: 'উচ্চ', medium: 'মধ্যম', low: 'কম',
    pending: 'মুলতুবি', assigned: 'নিযুক্ত', completed: 'সম্পূর্ণ',
    nearbyIssues: 'কাছের সমস্যা', communityConfirm: 'আপনার এলাকায় কি এই সমস্যা আছে?',
    yesConfirm: '✓ হ্যাঁ, দেখছি', alreadyConfirmed: '✓ নিশ্চিত হয়েছে',
    confirmations: 'নিশ্চিতকরণ', noTasksAvailable: 'এখন কোনো কাজ নেই',
    tasksNearYou: 'আপনার কাছে কাজ', mapView: 'ম্যাপ দৃশ্য', listView: 'তালিকা দৃশ্য',
    incomingIssues: 'আগত সমস্যা', taskManagement: 'টাস্ক ম্যানেজমেন্ট',
    volunteers: 'স্বেচ্ছাসেবক', analytics: 'বিশ্লেষণ',
  },
  pa: {
    dashboard: 'ਡੈਸ਼ਬੋਰਡ', reportIssue: 'ਸਮੱਸਿਆ ਦੱਸੋ', myIssues: 'ਮੇਰੀਆਂ ਸਮੱਸਿਆਵਾਂ',
    notifications: 'ਸੂਚਨਾਵਾਂ', settings: 'ਸੈਟਿੰਗਾਂ', logout: 'ਲੌਗ ਆਊਟ',
    availableTasks: 'ਉਪਲਬਧ ਕੰਮ', myTasks: 'ਮੇਰੇ ਕੰਮ', activity: 'ਗਤੀਵਿਧੀ',
    welcome: 'ਵਾਪਸ ਸੁਆਗਤ!', searchIssues: 'ਸਮੱਸਿਆਵਾਂ ਲੱਭੋ...', searchTasks: 'ਕੰਮ ਲੱਭੋ...',
    viewDetails: 'ਵੇਰਵੇ ਦੇਖੋ', acceptTask: 'ਕੰਮ ਸਵੀਕਾਰ ਕਰੋ', rejectTask: 'ਰੱਦ ਕਰੋ',
    markComplete: 'ਪੂਰਾ ਕਰੋ', submitProof: 'ਸਬੂਤ ਜਮ੍ਹਾਂ ਕਰੋ',
    localityIssues: 'ਭਾਈਚਾਰਕ ਸਮੱਸਿਆਵਾਂ', confirmIssue: 'ਇਸ ਸਮੱਸਿਆ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ',
    issueReported: 'ਸਮੱਸਿਆ ਦੱਸੀ ਗਈ', liveTracking: 'ਲਾਈਵ ਟ੍ਰੈਕਿੰਗ', language: 'ਭਾਸ਼ਾ',
    reportNewIssue: 'ਨਵੀਂ ਸਮੱਸਿਆ ਦੱਸੋ', title: 'ਸਿਰਲੇਖ', description: 'ਵੇਰਵਾ',
    location: 'ਸਥਾਨ', category: 'ਸ਼੍ਰੇਣੀ', urgency: 'ਤੁਰੰਤਤਾ',
    submit: 'ਜਮ੍ਹਾਂ ਕਰੋ', cancel: 'ਰੱਦ ਕਰੋ', high: 'ਉੱਚ', medium: 'ਦਰਮਿਆਨਾ', low: 'ਘੱਟ',
    pending: 'ਲੰਬਿਤ', assigned: 'ਸੌਂਪਿਆ', completed: 'ਪੂਰਾ',
    nearbyIssues: 'ਨਜ਼ਦੀਕੀ ਸਮੱਸਿਆਵਾਂ', communityConfirm: 'ਕੀ ਤੁਸੀਂ ਆਪਣੇ ਇਲਾਕੇ ਵਿੱਚ ਇਹ ਸਮੱਸਿਆ ਦੇਖਦੇ ਹੋ?',
    yesConfirm: '✓ ਹਾਂ, ਦੇਖ ਰਿਹਾ ਹਾਂ', alreadyConfirmed: '✓ ਪੁਸ਼ਟੀ ਕੀਤੀ',
    confirmations: 'ਪੁਸ਼ਟੀਆਂ', noTasksAvailable: 'ਹੁਣੇ ਕੋਈ ਕੰਮ ਉਪਲਬਧ ਨਹੀਂ',
    tasksNearYou: 'ਤੁਹਾਡੇ ਨੇੜੇ ਕੰਮ', mapView: 'ਨਕਸ਼ਾ ਦ੍ਰਿਸ਼', listView: 'ਸੂਚੀ ਦ੍ਰਿਸ਼',
    incomingIssues: 'ਆਉਣ ਵਾਲੀਆਂ ਸਮੱਸਿਆਵਾਂ', taskManagement: 'ਕਾਰਜ ਪ੍ਰਬੰਧਨ',
    volunteers: 'ਸਵੈਸੇਵਕ', analytics: 'ਵਿਸ਼ਲੇਸ਼ਣ',
  },
  gu: {
    dashboard: 'ડૅશબોર્ડ', reportIssue: 'સમસ્યા નોંધો', myIssues: 'મારી સમસ્યાઓ',
    notifications: 'સૂચનાઓ', settings: 'સેટિંગ્સ', logout: 'લૉગ આઉટ',
    availableTasks: 'ઉપલબ્ધ કાર્યો', myTasks: 'મારા કાર્યો', activity: 'પ્રવૃત્તિ',
    welcome: 'પાછા સ્વાગત!', searchIssues: 'સમસ્યાઓ શોધો...', searchTasks: 'કાર્યો શોધો...',
    viewDetails: 'વિગતો જુઓ', acceptTask: 'કાર્ય સ્વીકારો', rejectTask: 'અસ્વીકાર',
    markComplete: 'પૂર્ણ કરો', submitProof: 'પ્રૂફ સબમિટ કરો',
    localityIssues: 'સામુદાયિક સમસ્યાઓ', confirmIssue: 'આ સમસ્યાની પુષ્ટિ કરો',
    issueReported: 'સમસ્યા નોંધાઈ', liveTracking: 'લાઇવ ટ્રૅકિંગ', language: 'ભાષા',
    reportNewIssue: 'નવી સમસ્યા નોંધો', title: 'શીર્ષક', description: 'વર્ણન',
    location: 'સ્થાન', category: 'શ્રેણી', urgency: 'તાકીદ',
    submit: 'સબમિટ', cancel: 'રદ કરો', high: 'ઉચ્ચ', medium: 'મધ્યમ', low: 'ઓછી',
    pending: 'બાકી', assigned: 'સોંપેલ', completed: 'પૂર્ણ',
    nearbyIssues: 'નજીકની સમસ્યાઓ', communityConfirm: 'શું તમે તમારા વિસ્તારમાં આ સમસ્યા જુઓ છો?',
    yesConfirm: '✓ હા, જોઉ છું', alreadyConfirmed: '✓ પુષ્ટિ કરી',
    confirmations: 'પુષ્ટિઓ', noTasksAvailable: 'હાલ કોઈ કાર્ય ઉપલબ્ધ નથી',
    tasksNearYou: 'તમારી પાસે કાર્યો', mapView: 'નકશો દૃશ્ય', listView: 'સૂચિ દૃશ્ય',
    incomingIssues: 'આવનારી સમસ્યાઓ', taskManagement: 'કાર્ય સંચાલન',
    volunteers: 'સ્વયંસેવકો', analytics: 'વિશ્લેષણ',
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey) => string;
  currentLangOption: LanguageOption;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: TranslationKey): string => {
    return translations[language][key] || translations.en[key] || key;
  };

  const currentLangOption = languageOptions.find(l => l.code === language) || languageOptions[0];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, currentLangOption }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
}
