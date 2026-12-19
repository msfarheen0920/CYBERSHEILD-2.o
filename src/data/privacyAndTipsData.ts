import type { Language } from '../lib/firestoreValidation';

export interface ChecklistItem {
  id: string;
  label: Record<Language, string>;
  detail: Record<Language, string>;
}

export interface PrivacyTopic {
  id: string;
  icon: string;
  title: Record<Language, string>;
  summary: Record<Language, string>;
  tips: Record<Language, string[]>;
}

export const SECURITY_CHECKLIST: ChecklistItem[] = [
  {
    id: 'mfa_email',
    label: {
      en: 'Enable MFA on your primary email account',
      te: 'మీ ప్రధాన ఈమెయిల్ ఖాతాకు MFA ఆన్ చేయండి',
      hi: 'अपने मुख्य ईमेल खाते पर MFA चालू करें',
    },
    detail: {
      en: 'Email controls password resets for most banking and social services.',
      te: 'బ్యాంకింగ్ మరియు సోషల్ ఖాతాల రీసెట్ ఈమెయిల్ ద్వారానే జరుగుతుంది.',
      hi: 'ज़्यादातर खातों का पासवर्ड रीसेट आपके ईमेल से होता है।',
    },
  },
  {
    id: 'unique_passwords',
    label: {
      en: 'Use unique passwords for banking and email',
      te: 'బ్యాంకింగ్ & ఈమెయిల్‌కు వేర్వేరు పాస్‌వర్డ్‌లు వాడండి',
      hi: 'बैंकिंग और ईमेल के लिए अलग पासवर्ड रखें',
    },
    detail: {
      en: 'Prevents one website breach from unlocking your other accounts.',
      te: 'ఒక సైట్ లీక్ అయితే మిగతా ఖాతాలు సురక్షితంగా ఉంటాయి.',
      hi: 'एक वेबसाइट के डेटा लीक से बाकी खाते सुरक्षित रहते हैं।',
    },
  },
  {
    id: 'os_updates',
    label: {
      en: 'Keep phone and browser updates turned on',
      te: 'ఫోన్ మరియు బ్రౌజర్ అప్‌డేట్‌లు ఆన్ ఉంచండి',
      hi: 'फ़ोन और ब्राउज़र के ऑटो-अपडेट चालू रखें',
    },
    detail: {
      en: 'Security patches close vulnerabilities exploited by malware.',
      te: 'సెక్యూరిటీ అప్‌డేట్‌లు మాల్వేర్ నుండి రక్షిస్తాయి.',
      hi: 'सुरक्षा अपडेट मैलवेयर से बचाव करते हैं।',
    },
  },
  {
    id: 'app_permissions',
    label: {
      en: 'Audit camera, mic, SMS, and location permissions',
      te: 'కెమెరా, మైక్, SMS, లొకేషన్ అనుమతులను సమీక్షించండి',
      hi: 'कैमरा, माइक, SMS और लोकेशन अनुमतियों की समीक्षा करें',
    },
    detail: {
      en: 'Revoke permissions from apps that do not need them.',
      te: 'అవసరం లేని యాప్‌ల అనుమతులను తొలగించండి.',
      hi: 'अनावश्यक ऐप्स की अनुमतियाँ हटा दें।',
    },
  },
  {
    id: 'social_privacy',
    label: {
      en: 'Lock down social media profile visibility',
      te: 'సోషల్ మీడియా ప్రొఫైల్ గోప్యతను సెట్ చేయండి',
      hi: 'सोशल मीडिया प्रोफ़ाइल की प्राइवेसी सख्त करें',
    },
    detail: {
      en: 'Hide phone numbers, birth year, and address from strangers.',
      te: 'ఫోన్ నంబర్, పుట్టిన తేదీ వంటివి ఇతరులకు కనిపించకుండా చేయండి.',
      hi: 'फ़ोन नंबर, जन्म वर्ष और पता अजनबियों से छिपाएँ।',
    },
  },
  {
    id: 'backup_codes',
    label: {
      en: 'Know official cyber helpline 1930 & cybercrime.gov.in',
      te: 'అధికారిక హెల్ప్‌లైన్ 1930 & cybercrime.gov.in గుర్తుంచుకోండి',
      hi: 'आधिकारिक हेल्पलाइन 1930 और cybercrime.gov.in याद रखें',
    },
    detail: {
      en: 'Fast reporting improves chances of freezing fraudulent transfers.',
      te: 'వెంటనే ఫిర్యాదు చేస్తే మోసపోయిన డబ్బును ఆపే అవకాశం పెరుగుతుంది.',
      hi: 'तुरंत रिपोर्ट करने से ठगी की रकम रोकने की संभावना बढ़ती है।',
    },
  },
];

export const DAILY_TIPS: Record<Language, string[]> = {
  en: [
    'Before clicking a link in an urgent SMS, inspect the exact domain name carefully — scammers swap letters like "l" and "1".',
    'Never approve a UPI collect request or enter your UPI PIN to "receive" money — PINs are only required when sending money.',
    'Turn off "Install unknown apps" on Android so forwarded APK files cannot silently steal SMS OTPs.',
    'Use an authenticator app or passkey instead of SMS codes whenever a service offers it.',
    'Avoid using public Wi-Fi for banking or shopping unless you trust the network or use a reputable VPN.',
  ],
  te: [
    'అత్యవసర SMS లోని లింక్‌ను క్లిక్ చేసే ముందు డొమైన్ పేరును జాగ్రత్తగా చదవండి.',
    'డబ్బు "పొందడానికి" UPI PIN ఎప్పుడూ అవసరం లేదు — పంపేటప్పుడు మాత్రమే PIN వేయాలి.',
    'SMS OTP దొంగతనం ఆపడానికి Android లో "Install unknown apps" ఆఫ్ చేసి ఉంచండి.',
    'అవకాశం ఉన్న చోట SMS కోడ్‌కు బదులు ఆథెంటికేటర్ యాప్ లేదా పాస్‌కీ వాడండి.',
    'పబ్లిక్ Wi-Fi పై బ్యాంకింగ్ లేదా చెల్లింపులు చేయడం నివారించండి.',
  ],
  hi: [
    'किसी ज़रूरी SMS लिंक पर क्लिक करने से पहले डोमेन नाम की स्पेलिंग ध्यान से जाँचें।',
    'पैसे "प्राप्त करने" के लिए UPI PIN की ज़रूरत नहीं होती — PIN केवल भेजते समय डाला जाता है।',
    'फ़ॉरवर्ड की गई APK फ़ाइलों से बचने के लिए "Install unknown apps" बंद रखें।',
    'जहाँ उपलब्ध हो, SMS OTP की जगह ऑथेंटिकेटर ऐप या पासकी का उपयोग करें।',
    'पब्लिक Wi-Fi पर बैंकिंग या ऑनलाइन भुगतान करने से बचें।',
  ],
};

export const PRIVACY_TOPICS: PrivacyTopic[] = [
  {
    id: 'online_privacy',
    icon: 'EyeOff',
    title: {
      en: 'Online Privacy Awareness',
      te: 'ఆన్‌లైన్ ప్రైవసీ అవగాహన',
      hi: 'ऑनलाइन प्राइवेसी जागरूकता',
    },
    summary: {
      en: 'Minimize the personal footprint you share publicly so attackers cannot easily impersonate you or guess security answers.',
      te: 'వ్యక్తిగత వివరాలను తక్కువగా షేర్ చేయడం వల్ల మోసగాళ్లు మిమ్మల్ని అనుకరించలేరు.',
      hi: 'सार्वजनिक रूप से कम व्यक्तिगत जानकारी साझा करने से धोखेबाज़ आपकी नकल नहीं कर पाते।',
    },
    tips: {
      en: ['Avoid posting boarding passes, ID cards, or school details publicly.', 'Use separate email addresses for shopping newsletters and banking.'],
      te: ['బోర్డింగ్ పాస్‌లు, ఐడి కార్డుల ఫోటోలను ఆన్‌లైన్‌లో పోస్ట్ చేయకండి.', 'బ్యాంకింగ్‌కు మరియు షాపింగ్‌కు వేర్వేరు ఈమెయిల్‌లు వాడండి.'],
      hi: ['बोर्डिंग पास या आईडी कार्ड की फोटो सोशल मीडिया पर पोस्ट न करें।', 'बैंकिंग और शॉपिंग के लिए अलग-अलग ईमेल पते रखें।'],
    },
  },
  {
    id: 'social_media',
    icon: 'Users',
    title: {
      en: 'Social Media Privacy',
      te: 'సోషల్ మీడియా ప్రైవసీ',
      hi: 'सोशल मीडिया प्राइवेसी',
    },
    summary: {
      en: 'Configure audience settings so only approved contacts see personal updates, photos, and friend lists.',
      te: 'మీ పోస్ట్‌లు మరియు ఫోటోలను మీరు నమ్మే వ్యక్తులు మాత్రమే చూసేలా సెట్ చేయండి.',
      hi: 'सेटिंग्स ऐसी रखें कि केवल आपके परिचित ही आपकी पोस्ट और फ़ोन नंबर देख सकें।',
    },
    tips: {
      en: ['Disable tagging without approval.', 'Review connected third-party apps every few months and remove unused ones.'],
      te: ['మీ అనుమతి లేకుండా ట్యాగింగ్‌ను ఆఫ్ చేయండి.', 'వాడని థర్డ్-పార్టీ యాప్ యాక్సెస్‌ను తొలగించండి.'],
      hi: ['बिना अनुमति टैगिंग बंद करें।', 'पुराने कनेक्टेड ऐप्स की पहुँच हटा दें।'],
    },
  },
  {
    id: 'personal_data',
    icon: 'Database',
    title: {
      en: 'Personal Data Protection',
      te: 'వ్యక్తిగత డేటా రక్షణ',
      hi: 'व्यक्तिगत डेटा सुरक्षा',
    },
    summary: {
      en: 'Share government IDs, phone numbers, and financial records only with verified institutions over encrypted channels.',
      te: 'గుర్తింపు కార్డులు, బ్యాంక్ వివరాలను ధృవీకరించిన సంస్థలతో మాత్రమే పంచుకోండి.',
      hi: 'सरकारी आईडी और वित्तीय विवरण केवल प्रमाणित संस्थाओं के साथ साझा करें।',
    },
    tips: {
      en: ['Use masked IDs where officially permitted.', 'Shred printed bank statements before discarding them.'],
      te: ['అవసరమైన చోట మాస్క్‌డ్ ఐడిని వాడండి.', 'పాత బ్యాంక్ స్టేట్‌మెంట్లను చించి పారవేయండి.'],
      hi: ['जहाँ संभव हो मास्क्ड आईडी का उपयोग करें।', 'पुराने बैंक स्टेटमेंट फेंकने से पहले नष्ट कर दें।'],
    },
  },
  {
    id: 'safe_browsing',
    icon: 'Globe',
    title: {
      en: 'Safe Browsing Habits',
      te: 'సురక్షిత బ్రౌజింగ్ అలవాట్లు',
      hi: 'सुरक्षित ब्राउज़िंग आदतें',
    },
    summary: {
      en: 'Turn on enhanced safe browsing warnings and keep your web browser up to date.',
      te: 'బ్రౌజర్‌లో సేఫ్ బ్రౌజింగ్ హెచ్చరికలను ఆన్ చేయండి మరియు ఎప్పుడూ అప్‌డేట్ ఉంచండి.',
      hi: 'ब्राउज़र में सुरक्षित ब्राउज़िंग सुरक्षा चालू रखें और समय पर अपडेट करें।',
    },
    tips: {
      en: ['Bookmark official bank and government websites instead of searching every time.', 'Close tabs asking for urgent software updates or fake virus cleanup.'],
      te: ['బ్యాంక్ మరియు ప్రభుత్వ సైట్లను బుక్‌మార్క్ చేసుకోండి.', 'నకిలీ వైరస్ హెచ్చరిక పాప్-అప్‌లను వెంటనే మూసివేయండి.'],
      hi: ['बैंक और सरकारी वेबसाइटों को बुकमार्क करें।', 'नकली वायरस चेतावनी वाले पॉप-अप तुरंत बंद करें।'],
    },
  },
  {
    id: 'browser_permissions',
    icon: 'Sliders',
    title: {
      en: 'Browser Permissions',
      te: 'బ్రౌజర్ అనుమతులు',
      hi: 'ब्राउज़र अनुमतियाँ',
    },
    summary: {
      en: 'Websites should only get camera, microphone, notification, or clipboard access when you actively need them.',
      te: 'అవసరమైనప్పుడు మాత్రమే వెబ్‌సైట్లకు కెమెరా, మైక్ లేదా నోటిఫికేషన్ అనుమతి ఇవ్వండి.',
      hi: 'वेबसाइटों को कैमरा, माइक या नोटिफ़िकेशन की अनुमति केवल ज़रूरत होने पर दें।',
    },
    tips: {
      en: ['Block spammy notification prompts from unfamiliar blogs or download sites.', 'Review Settings > Site Settings monthly to clear stale grants.'],
      te: ['తెలియని సైట్ల నోటిఫికేషన్ అభ్యర్థనలను బ్లాక్ చేయండి.', 'నెలకొకసారి సైట్ సెట్టింగ్స్ సమీక్షించండి.'],
      hi: ['अनजान साइटों की नोटिफ़िकेशन अनुमतियाँ ब्लॉक करें।', 'हर महीने ब्राउज़र की साइट सेटिंग्स जाँचें।'],
    },
  },
  {
    id: 'app_permissions',
    icon: 'Smartphone',
    title: {
      en: 'Mobile App Permissions',
      te: 'మొబైల్ యాప్ అనుమతులు',
      hi: 'मोबाइल ऐप अनुमतियाँ',
    },
    summary: {
      en: 'A flashlight or calculator app should never ask to read your SMS messages, contacts, or accessibility services.',
      te: 'టార్చ్ లేదా క్యాలిక్యులేటర్ యాప్‌కు SMS లేదా కాంటాక్ట్‌ల అనుమతి అవసరం లేదు.',
      hi: 'फ़्लैशलाइट या कैलकुलेटर ऐप को SMS या कॉन्टैक्ट्स की अनुमति नहीं होनी चाहिए।',
    },
    tips: {
      en: ['Download apps only from official app stores.', 'Be especially cautious with Accessibility Service permissions — malware abuses them.'],
      te: ['అధికారిక యాప్ స్టోర్ల నుండి మాత్రమే యాప్స్ డౌన్‌లోడ్ చేయండి.', 'Accessibility అనుమతులు అడిగే యాప్స్ పట్ల జాగ్రత్తగా ఉండండి.'],
      hi: ['ऐप्स केवल आधिकारिक स्टोर से डाउनलोड करें।', 'Accessibility अनुमति माँगने वाले ऐप्स से सावधान रहें।'],
    },
  },
  {
    id: 'location_safety',
    icon: 'MapPin',
    title: {
      en: 'Location-Sharing Safety',
      te: 'లొకేషన్ షేరింగ్ భద్రత',
      hi: 'लोकेशन शेयरिंग सुरक्षा',
    },
    summary: {
      en: 'Choose "While using the app" and disable precise location unless turn-by-turn navigation requires it.',
      te: 'అవసరమైన యాప్స్‌కు మాత్రమే "While using the app" లొకేషన్ అనుమతి ఇవ్వండి.',
      hi: 'केवल आवश्यक ऐप्स को "While using the app" लोकेशन अनुमति दें।',
    },
    tips: {
      en: ['Turn off photo geotagging before uploading pictures publicly.', 'Delay posting vacation photos until after returning home.'],
      te: ['పబ్లిక్ ఫోటోలలో లొకేషన్ ట్యాగ్ ఆఫ్ చేయండి.', 'ప్రయాణ ఫోటోలను ఇంటికి తిరిగి వచ్చాక పోస్ట్ చేయండి.'],
      hi: ['फ़ोटो अपलोड करने से पहले लोकेशन टैग बंद करें।', 'छुट्टियों की फ़ोटो घर लौटने के बाद साझा करें।'],
    },
  },
  {
    id: 'cookies_tracking',
    icon: 'Cookie',
    title: {
      en: 'Data Tracking & Cookies',
      te: 'డేటా ట్రాకింగ్ & కుకీలు',
      hi: 'डेटा ट्रैकिंग और कुकीज़',
    },
    summary: {
      en: 'Third-party cookies and trackers build advertising profiles across websites you visit.',
      te: 'థర్డ్-పార్టీ కుకీలు మీ బ్రౌజింగ్ అలవాట్లను ట్రాక్ చేస్తాయి.',
      hi: 'थर्ड-पार्टी कुकीज़ अलग-अलग वेबसाइटों पर आपकी गतिविधि ट्रैक करती हैं।',
    },
    tips: {
      en: ['Choose "Reject non-essential" on cookie banners when browsing casually.', 'Block third-party cookies in your browser privacy settings.'],
      te: ['అవసరం లేని కుకీలను తిరస్కరించండి.', 'బ్రౌజర్‌లో థర్డ్-పార్టీ కుకీలను బ్లాక్ చేయండి.'],
      hi: ['ग़ैर-ज़रूरी कुकीज़ को अस्वीकार करें।', 'ब्राउज़र में थर्ड-पार्टी कुकीज़ ब्लॉक करें।'],
    },
  },
  {
    id: 'identity_theft',
    icon: 'UserCheck',
    title: {
      en: 'Identity Theft Prevention',
      te: 'గుర్తింపు చోరీ నివారణ',
      hi: 'पहचान की चोरी से बचाव',
    },
    summary: {
      en: 'Monitor account statements and official credit reports periodically to catch unauthorized activity early.',
      te: 'బ్యాంక్ స్టేట్‌మెంట్లు మరియు క్రెడిట్ రిపోర్టులను తరచుగా తనిఖీ చేయండి.',
      hi: 'अनधिकृत लेनदेन पकड़ने के लिए बैंक स्टेटमेंट और क्रेडिट रिपोर्ट नियमित जाँचें।',
    },
    tips: {
      en: ['Enable SMS/email alerts for every bank login and transaction.', 'Act immediately if you see an unrecognized SIM swap or account alert.'],
      te: ['ప్రతి లావాదేవీకి SMS/ఈమెయిల్ అలర్ట్‌లు ఆన్ ఉంచండి.', 'తెలియని SIM మార్పు అలర్ట్ వస్తే వెంటనే టెలికాం ఆపరేటర్‌ను సంప్రదించండి.'],
      hi: ['हर बैंक लेनदेन पर SMS/ईमेल अलर्ट चालू रखें।', 'अनजान SIM स्वैप या लॉगिन अलर्ट पर तुरंत कार्रवाई करें।'],
    },
  },
  {
    id: 'personal_info_tips',
    icon: 'Lock',
    title: {
      en: 'Device Lock & Backup Hygiene',
      te: 'డివైస్ లాక్ & బ్యాకప్ భద్రత',
      hi: 'डिवाइस लॉक और बैकअप सुरक्षा',
    },
    summary: {
      en: 'Use biometric lock + a strong 6-digit PIN and keep encrypted backups of important files.',
      te: 'ఫోన్ మరియు ల్యాప్‌టాప్‌కు బలమైన పిన్ మరియు బయోమెట్రిక్ లాక్ ఉపయోగించండి.',
      hi: 'फ़ोन और लैपटॉप पर मज़बूत 6-अंकों का PIN और एन्क्रिप्टेड बैकअप रखें।',
    },
    tips: {
      en: ['Enable "Find My Device" so you can remotely lock or wipe a lost phone.', 'Log out from shared or cyber-café computers immediately after use.'],
      te: ['ఫోన్ పోయినప్పుడు లాక్ చేయడానికి "Find My Device" ఆన్ చేయండి.', 'ఇతరుల కంప్యూటర్ వాడిన తర్వాత వెంటనే లాగ్ అవుట్ చేయండి.'],
      hi: ['खोए फ़ोन के लिए "Find My Device" चालू रखें।', 'साझा कंप्यूटर उपयोग करने के बाद तुरंत लॉग आउट करें।'],
    },
  },
];
