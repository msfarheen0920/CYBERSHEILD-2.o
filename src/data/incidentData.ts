import type { IncidentType, Language } from '../lib/firestoreValidation';

export interface IncidentPlaybook {
  immediateSteps: Record<Language, string[]>;
  accountProtection: Record<Language, string[]>;
  nextSteps: Record<Language, string[]>;
}

export const INCIDENT_PLAYBOOKS: Record<IncidentType, IncidentPlaybook> = {
  phishing_website: {
    immediateSteps: {
      en: [
        'Close the website tab immediately without entering further details or downloading files.',
        'If you typed a password, change it right now on the real official website.',
        'If you entered card or banking details, contact your bank immediately to block the card.',
      ],
      te: [
        'వెంటనే ఆ వెబ్‌సైట్ ట్యాబ్‌ను మూసివేయండి.',
        'పాస్‌వర్డ్ ఎంటర్ చేసినట్లయితే అధికారిక సైట్‌లో వెంటనే మార్చండి.',
        'కార్డ్ వివరాలు ఇచ్చినట్లయితే వెంటనే బ్యాంక్‌కు కాల్ చేసి బ్లాక్ చేయండి.',
      ],
      hi: [
        'बिना कुछ डाउनलोड किए उस वेबसाइट का टैब तुरंत बंद कर दें।',
        'यदि पासवर्ड डाला था तो आधिकारिक साइट पर जाकर तुरंत बदलें।',
        'यदि कार्ड या बैंक विवरण दिया था तो तुरंत बैंक से संपर्क कर कार्ड ब्लॉक कराएँ।',
      ],
    },
    accountProtection: {
      en: [
        'Turn on Multi-Factor Authentication (MFA) on the affected account and your email.',
        'Change the same password anywhere else it was reused.',
        'Review recent logins and revoke unrecognized devices.',
      ],
      te: [
        'ప్రభావిత ఖాతా మరియు ఈమెయిల్‌కు MFA ఆన్ చేయండి.',
        'ఇతర సైట్లలో అదే పాస్‌వర్డ్ వాడి ఉంటే మార్చండి.',
        'తెలియని డివైస్‌ల లాగిన్ సెషన్‌లను తొలగించండి.',
      ],
      hi: [
        'प्रभावित खाते और ईमेल पर MFA चालू करें।',
        'जहाँ वही पासवर्ड दोहराया था वहाँ तुरंत बदलें।',
        'हाल के लॉगिन देखकर अनजान डिवाइस हटाएँ।',
      ],
    },
    nextSteps: {
      en: [
        'Keep screenshots or URL notes safely (without storing passwords or OTPs).',
        'Report phishing URLs to the official cybercrime portal if fraud occurred.',
      ],
      te: [
        'ఆధారాల స్క్రీన్‌షాట్‌లను (పాస్‌వర్డ్‌లు లేకుండా) జాగ్రత్తగా ఉంచండి.',
        'మోసం జరిగితే అధికారిక సైబర్ క్రైమ్ పోర్టల్‌లో ఫిర్యాదు చేయండి.',
      ],
      hi: [
        'बिना पासवर्ड/OTP के स्क्रीनशॉट या URL नोट सुरक्षित रखें।',
        'धोखाधड़ी होने पर आधिकारिक साइबर क्राइम पोर्टल पर शिकायत दर्ज करें।',
      ],
    },
  },
  financial_fraud: {
    immediateSteps: {
      en: [
        'Call India National Cyber Crime Helpline 1930 IMMEDIATELY (within the first hour if possible).',
        'Contact your bank or UPI app fraud desk to freeze the card, UPI ID, or compromised account.',
        'Save transaction IDs, UTR numbers, timestamps, and screenshots of messages (never share your PIN/OTP).',
      ],
      te: [
        'వెంటనే భారత జాతీయ సైబర్ క్రైమ్ హెల్ప్‌లైన్ 1930 కు కాల్ చేయండి.',
        'కార్డ్ లేదా UPI ఖాతాను ఫ్రీజ్ చేయడానికి వెంటనే మీ బ్యాంక్‌ను సంప్రదించండి.',
        'UTR నంబర్, లావాదేవీ ID మరియు స్క్రీన్‌షాట్‌లను భద్రపరచండి.',
      ],
      hi: [
        'तुरंत राष्ट्रीय साइबर क्राइम हेल्पलाइन 1930 पर कॉल करें।',
        'कार्ड, UPI या बैंक खाते को फ़्रीज़ कराने के लिए तुरंत अपने बैंक को सूचित करें।',
        'लेनदेन ID, UTR नंबर और संदेशों के स्क्रीनशॉट सहेजकर रखें।',
      ],
    },
    accountProtection: {
      en: [
        'Change net-banking, email, and UPI app lock passwords from a clean device.',
        'Remove any remote screen-sharing apps (AnyDesk/TeamViewer) immediately.',
        'Lower daily transaction limits while reviewing your account.',
      ],
      te: [
        'నెట్-బ్యాంకింగ్ మరియు ఈమెయిల్ పాస్‌వర్డ్‌లను సురక్షిత డివైస్ నుండి మార్చండి.',
        'AnyDesk/TeamViewer వంటి స్క్రీన్-షేరింగ్ యాప్స్ వెంటనే అన్‌ఇన్‌స్టాల్ చేయండి.',
        'రోజువారీ లావాదేవీ పరిమితిని తగ్గించండి.',
      ],
      hi: [
        'साफ़ डिवाइस से नेट-बैंकिंग और ईमेल के पासवर्ड बदलें।',
        'AnyDesk या TeamViewer जैसे स्क्रीन-शेयरिंग ऐप तुरंत हटाएँ।',
        'खाते की जाँच पूरी होने तक दैनिक लेनदेन सीमा कम करें।',
      ],
    },
    nextSteps: {
      en: [
        'File an official financial cyber fraud complaint at https://cybercrime.gov.in/.',
        'Keep the official acknowledgement number for follow-up with your bank and local police.',
      ],
      te: [
        'https://cybercrime.gov.in/ లో అధికారిక ఫిర్యాదు నమోదు చేయండి.',
        'బ్యాంక్ ఫాలో-అప్ కోసం అధికారిక రసీదు నంబర్‌ను భద్రపరచండి.',
      ],
      hi: [
        'https://cybercrime.gov.in/ पर आधिकारिक शिकायत दर्ज करें।',
        'बैंक और पुलिस फ़ॉलो-अप के लिए रसीद नंबर सुरक्षित रखें।',
      ],
    },
  },
  suspicious_call: {
    immediateSteps: {
      en: [
        'Hang up immediately and block the caller in your phone app.',
        'Do not call back or follow instructions sent via SMS/WhatsApp afterward.',
        'If you shared banking details or OTP, notify your bank and call 1930 immediately.',
      ],
      te: [
        'వెంటనే కాల్ కట్ చేసి ఆ నంబర్‌ను బ్లాక్ చేయండి.',
        'తిరిగి కాల్ చేయవద్దు లేదా SMS సూచనలను పాటించవద్దు.',
        'OTP లేదా బ్యాంక్ వివరాలు చెప్పినట్లయితే వెంటనే బ్యాంక్‌కు మరియు 1930 కు కాల్ చేయండి.',
      ],
      hi: [
        'तुरंत कॉल काटें और फ़ोन में वह नंबर ब्लॉक करें।',
        'वापस कॉल न करें और बाद में आए संदेशों के निर्देश न मानें।',
        'यदि OTP या बैंक विवरण बताया था तो तुरंत बैंक और 1930 को सूचित करें।',
      ],
    },
    accountProtection: {
      en: [
        'Uninstall any app the caller asked you to download.',
        'Change passwords and enable call/SMS spam filters.',
      ],
      te: [
        'కాలర్ చెప్పినట్లు డౌన్‌లోడ్ చేసిన యాప్స్ వెంటనే తొలగించండి.',
        'పాస్‌వర్డ్‌లను మార్చి స్పామ్ ఫిల్టర్ ఆన్ చేయండి.',
      ],
      hi: [
        'कॉलर के कहने पर डाउनलोड किए गए ऐप तुरंत हटा दें।',
        'पासवर्ड बदलें और स्पैम फ़िल्टर चालू करें।',
      ],
    },
    nextSteps: {
      en: [
        'Report the suspicious number via the Spam Call Awareness tool and official telecom portals (Chakshu / cybercrime.gov.in).',
      ],
      te: [
        'స్పామ్ కాల్ అవగాహన విభాగంలో మరియు cybercrime.gov.in లో నివేదించండి.',
      ],
      hi: [
        'स्पैम कॉल जागरूकता टूल और आधिकारिक पोर्टल (cybercrime.gov.in) पर रिपोर्ट करें।',
      ],
    },
  },
  social_media_fraud: {
    immediateSteps: {
      en: [
        'Stop communicating with the impersonator or scammer and capture screenshots of the profile and chat.',
        'Warn friends and family if the account is pretending to be you asking for money.',
        'Report the fake account directly inside the social platform.',
      ],
      te: [
        'మోసగాడితో చాట్ ఆపి స్క్రీన్‌షాట్‌లను సేవ్ చేయండి.',
        'మీ పేరుతో డబ్బు అడుగుతున్నట్లయితే స్నేహితులు, కుటుంబ సభ్యులను అప్రమత్తం చేయండి.',
        'ఆ నకిలీ ప్రొఫైల్‌ను సంబంధిత ప్లాట్‌ఫారమ్‌లో రిపోర్ట్ చేయండి.',
      ],
      hi: [
        'धोखेबाज़ से बातचीत बंद करें और प्रोफ़ाइल व चैट के स्क्रीनशॉट लें।',
        'अगर आपके नाम से पैसे माँगे जा रहे हैं तो दोस्तों व परिवार को सतर्क करें।',
        'संबंधित सोशल मीडिया प्लेटफ़ॉर्म पर फ़र्जी खाते की रिपोर्ट करें।',
      ],
    },
    accountProtection: {
      en: [
        'Change your password, enable MFA, and switch profile privacy to Friends/Private.',
        'Remove unfamiliar third-party app permissions.',
      ],
      te: [
        'పాస్‌వర్డ్ మార్చి MFA ఆన్ చేసి ప్రొఫైల్‌ను ప్రైవేట్‌గా సెట్ చేయండి.',
        'తెలియని థర్డ్-పార్టీ యాప్ అనుమతులను తొలగించండి.',
      ],
      hi: [
        'पासवर्ड बदलें, MFA चालू करें और प्रोफ़ाइल को प्राइवेट रखें।',
        'अनजान थर्ड-पार्टी ऐप की पहुँच हटा दें।',
      ],
    },
    nextSteps: {
      en: ['If money was sent or threats occurred, report at https://cybercrime.gov.in/ and call 1930 for financial losses.'],
      te: ['డబ్బు కోల్పోయినా లేదా బెదిరింపులు ఉన్నా cybercrime.gov.in లో ఫిర్యాదు చేయండి.'],
      hi: ['यदि पैसे गए हैं या धमकी मिली है तो cybercrime.gov.in पर शिकायत दर्ज करें।'],
    },
  },
  identity_theft: {
    immediateSteps: {
      en: [
        'Document exactly which identity details may have been exposed (without recording full ID numbers here).',
        'Contact affected banks, telecom providers, and government agencies immediately.',
      ],
      te: [
        'ఏ గుర్తింపు వివరాలు లీక్ అయ్యాయో నోట్ చేసుకోండి.',
        'బ్యాంకులు మరియు టెలికాం ఆపరేటర్లకు వెంటనే తెలియజేయండి.',
      ],
      hi: [
        'नोट करें कि कौन सी पहचान संबंधी जानकारी उजागर हो सकती है।',
        'संबंधित बैंकों और टेलीकॉम प्रदाताओं को तुरंत सूचित करें।',
      ],
    },
    accountProtection: {
      en: [
        'Enable transaction and credit alerts and review bank statements carefully.',
        'Lock SIM settings with a SIM PIN and contact your mobile operator if signal drops unexpectedly.',
      ],
      te: [
        'బ్యాంక్ మరియు క్రెడిట్ అలర్ట్‌లను ఆన్ చేయండి.',
        'సిమ్‌కు PIN సెట్ చేసి స్టేట్‌మెంట్లను పరిశీలించండి.',
      ],
      hi: [
        'लेनदेन और क्रेडिट अलर्ट चालू करें और स्टेटमेंट जाँचें।',
        'SIM पर PIN लगाएँ और किसी असामान्य नेटवर्क बंद होने पर तुरंत संपर्क करें।',
      ],
    },
    nextSteps: {
      en: ['File an official identity theft report at https://cybercrime.gov.in/ and save your acknowledgement number.'],
      te: ['https://cybercrime.gov.in/ లో అధికారిక ఫిర్యాదు నమోదు చేయండి.'],
      hi: ['https://cybercrime.gov.in/ पर आधिकारिक रिपोर्ट दर्ज करें।'],
    },
  },
  account_hacking: {
    immediateSteps: {
      en: [
        'Use the official account recovery flow from a trusted, malware-free device.',
        'Sign out of all active sessions and revoke unfamiliar connected devices.',
        'Scan your computer or phone with updated security software if malware is suspected.',
      ],
      te: [
        'సురక్షిత డివైస్ నుండి అధికారిక ఖాతా రికవరీ ప్రారంభించండి.',
        'అన్ని యాక్టివ్ సెషన్ల నుండి లాగ్ అవుట్ చేసి తెలియని డివైస్‌లను తొలగించండి.',
        'మాల్వేర్ అనుమానం ఉంటే సెక్యూరిటీ స్కాన్ చేయండి.',
      ],
      hi: [
        'सुरक्षित डिवाइस से आधिकारिक खाता रिकवरी शुरू करें।',
        'सभी सक्रिय सत्रों से साइन आउट करें और अनजान डिवाइस हटाएँ।',
        'मैलवेयर की आशंका होने पर एंटीवायरस स्कैन चलाएँ।',
      ],
    },
    accountProtection: {
      en: [
        'Set a brand-new unique password and enable an authenticator app or passkey.',
        'Check email forwarding rules and recovery phone/email settings for unauthorized changes.',
      ],
      te: [
        'కొత్త ప్రత్యేక పాస్‌వర్డ్ మరియు ఆథెంటికేటర్ యాప్ MFA సెట్ చేయండి.',
        'ఈమెయిల్ ఫార్వర్డింగ్ రూల్స్ మరియు రికవరీ నంబర్లను తనిఖీ చేయండి.',
      ],
      hi: [
        'नया विशिष्ट पासवर्ड बनाएँ और ऑथेंटिकेटर ऐप MFA चालू करें।',
        'ईमेल फ़ॉरवर्डिंग नियम और रिकवरी फ़ोन/ईमेल सेटिंग्स जाँचें।',
      ],
    },
    nextSteps: {
      en: ['Alert contacts if spam was sent from your account and file at https://cybercrime.gov.in/ if misuse occurred.'],
      te: ['మీ ఖాతా నుండి స్పామ్ వెళ్లి ఉంటే పరిచయస్తులకు తెలియజేసి cybercrime.gov.in లో రిపోర్ట్ చేయండి.'],
      hi: ['अगर खाते से स्पैम भेजा गया हो तो परिचितों को सूचित करें और cybercrime.gov.in पर रिपोर्ट करें।'],
    },
  },
  suspicious_message: {
    immediateSteps: {
      en: [
        'Do not click links, reply, or download attachments from the suspicious SMS, email, or WhatsApp message.',
        'Inspect the sender address or phone number carefully.',
      ],
      te: [
        'అనుమానాస్పద SMS, ఇమెయిల్ లేదా WhatsApp లోని లింక్‌లను క్లిక్ చేయకండి.',
        'పంపిన వారి చిరునామా లేదా నంబర్‌ను జాగ్రత్తగా తనిఖీ చేయండి.',
      ],
      hi: [
        'संदिग्ध SMS, ईमेल या WhatsApp संदेश के लिंक न खोलें और जवाब न दें।',
        'भेजने वाले का पता या नंबर ध्यान से जाँचें।',
      ],
    },
    accountProtection: {
      en: [
        'Use the Phishing Link Detector to inspect any URL text safely without opening it.',
        'Mark the sender as spam and block them inside your messaging or email app.',
      ],
      te: [
        'లింక్‌ను ఓపెన్ చేయకుండా ఫిషింగ్ డిటెక్టర్‌లో తనిఖీ చేయండి.',
        'పంపిన వారిని స్పామ్‌గా మార్క్ చేసి బ్లాక్ చేయండి.',
      ],
      hi: [
        'लिंक खोले बिना फ़िशिंग डिटेक्टर में उसकी सुरक्षित जाँच करें।',
        'भेजने वाले को स्पैम चिह्नित कर ब्लॉक करें।',
      ],
    },
    nextSteps: {
      en: ['If you already shared data or lost money, follow the financial fraud steps and call 1930.'],
      te: ['మీరు ఇప్పటికే వివరాలు లేదా డబ్బు షేర్ చేసినట్లయితే వెంటనే 1930 కు కాల్ చేయండి.'],
      hi: ['यदि आप पहले ही जानकारी या पैसे साझा कर चुके हैं तो तुरंत 1930 पर कॉल करें।'],
    },
  },
  other: {
    immediateSteps: {
      en: [
        'Pause all interaction with the suspicious contact, app, or website.',
        'Preserve safe evidence (screenshots, dates, URLs — redact personal secrets).',
      ],
      te: [
        'అనుమానాస్పద వ్యక్తి, యాప్ లేదా వెబ్‌సైట్‌తో సంభాషణ వెంటనే ఆపండి.',
        'ఆధారాలను (పాస్‌వర్డ్‌లు లేకుండా) జాగ్రత్తగా భద్రపరచండి.',
      ],
      hi: [
        'संदिग्ध संपर्क, ऐप या वेबसाइट से बातचीत तुरंत रोकें।',
        'गोपनीय जानकारी छिपाकर सुरक्षित साक्ष्य सहेजें।',
      ],
    },
    accountProtection: {
      en: [
        'Update passwords on key accounts and turn on MFA.',
        'Check your device for unfamiliar installed apps or browser extensions.',
      ],
      te: [
        'ముఖ్య ఖాతాల పాస్‌వర్డ్‌లను మార్చి MFA ఆన్ చేయండి.',
        'తెలియని యాప్స్ లేదా బ్రౌజర్ ఎక్స్‌టెన్షన్‌లను తొలగించండి.',
      ],
      hi: [
        'मुख्य खातों के पासवर्ड बदलें और MFA चालू करें।',
        'डिवाइस से अनजान ऐप या ब्राउज़र एक्सटेंशन हटाएँ।',
      ],
    },
    nextSteps: {
      en: ['Consult https://cybercrime.gov.in/ for official guidance or call 1930 if financial fraud is involved.'],
      te: ['అధికారిక సహాయం కోసం https://cybercrime.gov.in/ ను సందర్శించండి లేదా 1930 కు కాల్ చేయండి.'],
      hi: ['आधिकारिक सहायता के लिए https://cybercrime.gov.in/ देखें या वित्तीय ठगी होने पर 1930 पर कॉल करें।'],
    },
  },
};
