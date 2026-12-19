import type { Language } from '../lib/firestoreValidation';

export interface QuizQuestion {
  question: Record<Language, string>;
  options: Record<Language, string[]>;
  correctIndex: number;
  explanation: Record<Language, string>;
}

export interface AcademyModule {
  id: string;
  badgeTitle: Record<Language, string>;
  title: Record<Language, string>;
  summary: Record<Language, string>;
  lessons: Record<Language, string[]>;
  quiz: QuizQuestion[];
}

export const ACADEMY_MODULES: AcademyModule[] = [
  {
    id: 'fundamentals',
    badgeTitle: { en: 'Safety Starter', te: 'భద్రతా ఆరంభకుడు', hi: 'सुरक्षा शुरुआती' },
    title: {
      en: 'Cybersecurity Fundamentals',
      te: 'సైబర్ భద్రత ప్రాథమికాలు',
      hi: 'साइबर सुरक्षा की मूल बातें',
    },
    summary: {
      en: 'Understand the CIA triad (Confidentiality, Integrity, Availability) in everyday life.',
      te: 'రోజువారీ జీవితంలో డిజిటల్ భద్రత ప్రాథమిక నియమాలను తెలుసుకోండి.',
      hi: 'रोज़मर्रा की ज़िंदगी में डिजिटल सुरक्षा के बुनियादी सिद्धांत सीखें।',
    },
    lessons: {
      en: [
        'Cybersecurity protects your accounts, money, photos, and personal identity from theft or misuse.',
        'Most attacks succeed through human urgency and trust — not complex movie-style hacking.',
        'Three simple habits block most everyday threats: strong unique passwords, MFA, and verifying unexpected links.',
      ],
      te: [
        'సైబర్ భద్రత మీ ఖాతాలు, డబ్బు మరియు వ్యక్తిగత గుర్తింపును దొంగతనం నుండి రక్షిస్తుంది.',
        'చాలా మోసాలు సాంకేతిక లోపాల కంటే తొందరపాటు మరియు నమ్మకాన్ని వాడుకొని జరుగుతాయి.',
        'బలమైన పాస్‌వర్డ్‌లు, MFA మరియు లింక్ తనిఖీ — ఈ 3 అలవాట్లు చాలా ప్రమాదాలను ఆపుతాయి.',
      ],
      hi: [
        'साइबर सुरक्षा आपके खातों, पैसों और पहचान को चोरी व दुरुपयोग से बचाती है।',
        'ज़्यादातर हमले जटिल हैकिंग की बजाय जल्दबाज़ी और भरोसे का फ़ायदा उठाकर होते हैं।',
        'मज़बूत पासवर्ड, MFA और लिंक जाँच — ये तीन आदतें ज़्यादातर ख़तरों को रोकती हैं।',
      ],
    },
    quiz: [
      {
        question: {
          en: 'Which everyday habit blocks the largest number of account takeovers?',
          te: 'ఖాతాల హ్యాకింగ్‌ను ఎక్కువగా ఆపే రోజువారీ అలవాటు ఏది?',
          hi: 'खाता हैक होने से सबसे ज़्यादा कौन सी आदत बचाती है?',
        },
        options: {
          en: ['Reusing one strong password everywhere', 'Turning on Multi-Factor Authentication (MFA)', 'Clearing browser history daily'],
          te: ['అన్నింటికీ ఒకే పాస్‌వర్డ్ వాడటం', 'Multi-Factor Authentication (MFA) ఆన్ చేయడం', 'బ్రౌజర్ హిస్టరీ డిలీట్ చేయడం'],
          hi: ['सभी जगह एक ही पासवर्ड रखना', 'Multi-Factor Authentication (MFA) चालू करना', 'ब्राउज़र हिस्ट्री रोज़ मिटाना'],
        },
        correctIndex: 1,
        explanation: {
          en: 'MFA requires a second verification step (such as an authenticator code), stopping attackers even if they learn your password.',
          te: 'MFA ఉంటే పాస్‌వర్డ్ తెలిసినా అటాకర్ మీ ఖాతాలోకి ప్రవేశించలేరు.',
          hi: 'MFA होने से पासवर्ड लीक होने पर भी दूसरा सुरक्षा चरण आपके खाते को बचाता है।',
        },
      },
      {
        question: {
          en: 'How do most online scams target beginners?',
          te: 'చాలా ఆన్‌లైన్ స్కామ్‌లు వ్యక్తులను ఎలా లక్ష్యంగా చేసుకుంటాయి?',
          hi: 'ज़्यादातर ऑनलाइन घोटाले लोगों को कैसे फँसाते हैं?',
        },
        options: {
          en: ['Creating fear or urgency so you act before checking', 'Sending handwritten letters', 'Asking you to update your OS'],
          te: ['భయం లేదా తొందరపాటు సృష్టించి ఆలోచించకుండా క్లిక్ చేయించడం', 'చేతితో రాసిన లేఖలు పంపడం', 'OS అప్‌డేట్ చేయమని చెప్పడం'],
          hi: ['डर या जल्दबाज़ी पैदा करके बिना सोचे कार्रवाई करवाना', 'हाथ से लिखे पत्र भेजना', 'OS अपडेट करने को कहना'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Urgency ("act within 10 minutes or account blocked") is the classic warning sign of a scam.',
          te: '"10 నిమిషాల్లో చేయకపోతే ఖాతా బ్లాక్" వంటి ఒత్తిడి స్కామ్‌కు ముఖ్య గుర్తు.',
          hi: '"10 मिनट में कार्रवाई न करने पर खाता बंद" जैसी धमकी घोटाले का प्रमुख संकेत है।',
        },
      },
    ],
  },
  {
    id: 'online_fraud',
    badgeTitle: { en: 'Fraud Spotter', te: 'మోసాల గుర్తింపు నిపుణుడు', hi: 'धोखाधड़ी पहचानकर्ता' },
    title: {
      en: 'Online Fraud Awareness',
      te: 'ఆన్‌లైన్ మోసాల అవగాహన',
      hi: 'ऑनलाइन धोखाधड़ी जागरूकता',
    },
    summary: {
      en: 'Recognize lottery prizes, fake parcel alerts, and job-task deposit scams.',
      te: 'లాటరీ బహుమతులు, నకిలీ పార్సిల్ అలర్ట్‌లు మరియు ఉద్యోగ మోసాలను గుర్తించండి.',
      hi: 'लॉटरी इनाम, नकली पार्सल अलर्ट और पार्ट-टाइम जॉब स्कैम को पहचानें।',
    },
    lessons: {
      en: [
        'If an offer promises guaranteed high returns for small tasks or upfront "registration fees", it is almost certainly fraud.',
        'Fake courier messages claim a parcel is stuck and ask you to pay a tiny fee on an unfamiliar link to steal card details.',
        'Verify any unexpected prize, refund, or government notice through the official website typed manually.',
      ],
      te: [
        'తక్కువ పనితో ఎక్కువ లాభం లేదా ముందుగా ఫీజు అడిగే ఆఫర్లు సాధారణంగా మోసాలు.',
        'నకిలీ కొరియర్ మెసేజ్‌లు చిన్న ఫీజు పేరుతో కార్డ్ వివరాలను దొంగిలించడానికి లింక్ పంపుతాయి.',
        'అనూహ్య బహుమతులు లేదా ప్రభుత్వ నోటీసులను అధికారిక వెబ్‌సైట్‌లో స్వయంగా తనిఖీ చేయండి.',
      ],
      hi: [
        'छोटे काम के बदले बड़े मुनाफ़े या पहले फ़ीस माँगने वाले ऑफ़र लगभग हमेशा धोखाधड़ी होते हैं।',
        'नकली कूरियर संदेश पार्सल रुकने का डर दिखाकर कार्ड विवरण चुराने वाले लिंक भेजते हैं।',
        'किसी भी इनाम या सरकारी सूचना को आधिकारिक वेबसाइट पर स्वयं जाकर सत्यापित करें।',
      ],
    },
    quiz: [
      {
        question: {
          en: 'A stranger on Telegram offers ₹3,000/day for liking videos after you pay a ₹1,500 deposit. What is this?',
          te: '₹1,500 డిపాజిట్ చేస్తే రోజుకు ₹3,000 ఇస్తామని Telegram మెసేజ్ వచ్చింది. ఇది ఏమిటి?',
          hi: '₹1,500 जमा करने पर रोज़ ₹3,000 देने का Telegram ऑफ़र क्या है?',
        },
        options: {
          en: ['A verified internship', 'A classic task-based online fraud scam', 'A bank cashback scheme'],
          te: ['నిజమైన ఇంటర్న్‌షిప్', 'ఆన్‌లైన్ టాస్క్ ఫ్రాడ్ స్కామ్', 'బ్యాంక్ క్యాష్‌బ్యాక్'],
          hi: ['प्रमाणित इंटर्नशिप', 'ऑनलाइन टास्क फ़्रॉड स्कैम', 'बैंक कैशबैक योजना'],
        },
        correctIndex: 1,
        explanation: {
          en: 'Legitimate employers never ask candidates to deposit money to unlock daily salaries or tasks.',
          te: 'నిజమైన సంస్థలు ఉద్యోగం కోసం ముందుగా డబ్బులు డిపాజిట్ చేయమని ఎప్పుడూ అడగవు.',
          hi: 'असली कंपनियाँ काम देने के नाम पर कभी पैसे जमा नहीं करवातीं।',
        },
      },
    ],
  },
  {
    id: 'phishing',
    badgeTitle: { en: 'Link Guardian', te: 'లింక్ రక్షకుడు', hi: 'लिंक रक्षक' },
    title: {
      en: 'Phishing & Scam Identification',
      te: 'ఫిషింగ్ & స్కామ్ గుర్తింపు',
      hi: 'फ़िशिंग और स्कैम पहचान',
    },
    summary: {
      en: 'Spot spoofed domains, HTTPS traps, and misleading shortened links.',
      te: 'నకిలీ డొమైన్‌లు, HTTPS భ్రమలు మరియు షార్ట్‌లింక్‌లను గుర్తించండి.',
      hi: 'नकली डोमेन, HTTPS के भ्रम और छोटे लिंक को पहचानना सीखें।',
    },
    lessons: {
      en: [
        'The real domain sits right before the first single "/" and to the left of the TLD (.com, .in, .gov.in).',
        'A padlock (HTTPS) only means the connection is encrypted — phishing sites frequently get free HTTPS certificates too.',
        'Look closely for lookalike spellings such as "paypa1.com" or "sbi-kyc-update.xyz".',
      ],
      te: [
        'అసలు డొమైన్ పేరు ఎప్పుడూ మొదటి "/" కు ముందు ఉంటుంది.',
        'HTTPS లాక్ గుర్తు సైట్ సురక్షితం అని కాదు, కనెక్షన్ ఎన్‌క్రిప్ట్ అయిందని మాత్రమే అర్థం.',
        '"paypa1.com" లేదా "sbi-kyc-update.xyz" వంటి నకిలీ స్పెల్లింగ్‌లను జాగ్రత్తగా గమనించండి.',
      ],
      hi: [
        'असली डोमेन हमेशा पहले "/" से ठीक पहले होता है।',
        'HTTPS लॉक का अर्थ केवल एन्क्रिप्टेड कनेक्शन है — फ़िशिंग साइटें भी HTTPS इस्तेमाल करती हैं।',
        '"paypa1.com" या "sbi-kyc-update.xyz" जैसी मिलती-जुलती स्पेलिंग पर ध्यान दें।',
      ],
    },
    quiz: [
      {
        question: {
          en: 'Does seeing "https://" guarantee a website is legitimate and safe?',
          te: '"https://" ఉంటే ఆ వెబ్‌సైట్ ఖచ్చితంగా సురక్షితమేనా?',
          hi: 'क्या "https://" दिखने का मतलब वेबसाइट पूरी तरह सुरक्षित है?',
        },
        options: {
          en: ['Yes, only banks can get HTTPS', 'No, attackers can also use HTTPS on fake phishing sites', 'Yes, if the page has a green button'],
          te: ['అవును, బ్యాంకులకే HTTPS వస్తుంది', 'కాదు, నకిలీ ఫిషింగ్ సైట్లు కూడా HTTPS ఉపయోగిస్తాయి', 'అవును, ఆకుపచ్చ బటన్ ఉంటే'],
          hi: ['हाँ, केवल बैंकों को HTTPS मिलता है', 'नहीं, फ़िशिंग वेबसाइटें भी HTTPS उपयोग करती हैं', 'हाँ, हरा बटन होने पर'],
        },
        correctIndex: 1,
        explanation: {
          en: 'Always inspect the full domain name and context; HTTPS alone never verifies trustworthiness.',
          te: 'ఎప్పుడూ పూర్తి డొమైన్ పేరును తనిఖీ చేయండి; HTTPS మాత్రమే భద్రతకు హామీ కాదు.',
          hi: 'हमेशा पूरा डोमेन नाम जाँचें; केवल HTTPS विश्वसनीयता की गारंटी नहीं है।',
        },
      },
    ],
  },
  {
    id: 'password_safety',
    badgeTitle: { en: 'Vault Keeper', te: 'పాస్‌వర్డ్ రక్షకుడు', hi: 'पासवर्ड रक्षक' },
    title: {
      en: 'Password Safety',
      te: 'పాస్‌వర్డ్ భద్రత',
      hi: 'पासवर्ड सुरक्षा',
    },
    summary: {
      en: 'Build long passphrases and avoid reuse across accounts.',
      te: 'పొడవైన పాస్‌ఫ్రేజ్‌లను రూపొందించి ప్రతి ఖాతాకు వేర్వేరు పాస్‌వర్డ్‌లను వాడండి.',
      hi: 'लंबे पासफ़्रेज़ बनाएँ और हर खाते पर अलग पासवर्ड उपयोग करें।',
    },
    lessons: {
      en: [
        'Length beats complexity tricks: 14–16 random characters or 4 unrelated words outperform "Name@123".',
        'If a password is leaked on one shopping site, attackers test it automatically on email and banking sites.',
        'Store unique generated passwords in a reputable password manager.',
      ],
      te: [
        '"Name@123" కంటే 14–16 అక్షరాలు లేదా 4 సంబంధం లేని పదాల పాస్‌ఫ్రేజ్ చాలా బలమైనది.',
        'ఒక సైట్‌లో పాస్‌వర్డ్ లీక్ అయితే హ్యాకర్లు దానిని ఇతర ఖాతాలపై కూడా పరీక్షిస్తారు.',
        'ప్రతి ఖాతాకు వేర్వేరు పాస్‌వర్డ్ గుర్తుపెట్టుకోవడానికి పాస్‌వర్డ్ మేనేజర్ వాడండి.',
      ],
      hi: [
        '"Name@123" के मुकाबले 14–16 अक्षर या 4 अलग शब्द कहीं ज़्यादा सुरक्षित होते हैं।',
        'एक साइट से लीक हुआ पासवर्ड हमलावर अन्य खातों पर अपने-आप आज़माते हैं।',
        'अलग-अलग पासवर्ड सँभालने के लिए विश्वसनीय पासवर्ड मैनेजर का उपयोग करें।',
      ],
    },
    quiz: [
      {
        question: {
          en: 'Which password is the strongest?',
          te: 'ఈ కింది వాటిలో అత్యంత బలమైన పాస్‌వర్డ్ ఏది?',
          hi: 'इनमें से सबसे मज़बूत पासवर्ड कौन सा है?',
        },
        options: {
          en: ['P@ssword123', 'Rahul@1998', 'river-lantern-cedar-48!'],
          te: ['P@ssword123', 'Rahul@1998', 'river-lantern-cedar-48!'],
          hi: ['P@ssword123', 'Rahul@1998', 'river-lantern-cedar-48!'],
        },
        correctIndex: 2,
        explanation: {
          en: 'Long, unrelated words combined with digits and symbols create high entropy and resist guessing attacks.',
          te: 'పొడవైన, సంబంధం లేని పదాలు మరియు చిహ్నాలు పాస్‌వర్డ్‌ను అత్యంత బలంగా మారుస్తాయి.',
          hi: 'लंबा और असंबद्ध शब्दों वाला पासफ़्रेज़ अनुमान लगाना बेहद कठिन बना देता है।',
        },
      },
    ],
  },
  {
    id: 'digital_privacy',
    badgeTitle: { en: 'Privacy Steward', te: 'ప్రైవసీ సంరక్షకుడు', hi: 'प्राइवेसी संरक्षक' },
    title: {
      en: 'Digital Privacy',
      te: 'డిజిటల్ ప్రైవసీ',
      hi: 'डिजिटल प्राइवेसी',
    },
    summary: {
      en: 'Control app permissions, tracking cookies, and personal sharing online.',
      te: 'యాప్ అనుమతులు, ట్రాకింగ్ కుకీలు మరియు వ్యక్తిగత షేరింగ్‌ను నియంత్రించండి.',
      hi: 'ऐप अनुमतियाँ, ट्रैकिंग कुकीज़ और निजी जानकारी साझा करना नियंत्रित करें।',
    },
    lessons: {
      en: [
        'Follow the principle of least privilege: apps should only access data strictly needed for their main function.',
        'Turn off precise location sharing for apps that do not provide maps or delivery.',
        'Review privacy dashboards on Google, social media, and your phone every quarter.',
      ],
      te: [
        'యాప్‌కు అవసరమైన కనీస అనుమతులు మాత్రమే ఇవ్వండి.',
        'మ్యాప్‌లు లేని యాప్‌లకు ఖచ్చితమైన లొకేషన్ అనుమతిని ఆఫ్ చేయండి.',
        'ప్రతి కొన్ని నెలలకు ఒకసారి ఫోన్ మరియు సోషల్ ప్రైవసీ సెట్టింగ్స్ సమీక్షించండి.',
      ],
      hi: [
        'ऐप को केवल उसके काम के लिए ज़रूरी न्यूनतम अनुमतियाँ दें।',
        'नेविगेशन या डिलीवरी न देने वाले ऐप्स की सटीक लोकेशन बंद रखें।',
        'हर कुछ महीनों में Google और सोशल मीडिया प्राइवेसी सेटिंग्स जाँचें।',
      ],
    },
    quiz: [
      {
        question: {
          en: 'A free photo filter app asks for permission to read your SMS inbox. What should you do?',
          te: 'ఉచిత ఫోటో యాప్ మీ SMS చదవడానికి అనుమతి అడిగింది. మీరు ఏం చేయాలి?',
          hi: 'एक मुफ़्त फ़ोटो ऐप आपके SMS पढ़ने की अनुमति माँग रहा है। आपको क्या करना चाहिए?',
        },
        options: {
          en: ['Allow it so the app runs faster', 'Deny the permission and consider uninstalling the app', 'Share your OTP directly'],
          te: ['అనుమతి ఇవ్వాలి', 'అనుమతిని నిరాకరించి యాప్‌ను అన్‌ఇన్‌స్టాల్ చేయాలి', 'OTP పంపాలి'],
          hi: ['अनुमति दे दें', 'अनुमति अस्वीकार करें और ऐप हटाने पर विचार करें', 'सीधे OTP साझा करें'],
        },
        correctIndex: 1,
        explanation: {
          en: 'Photo editors have no legitimate reason to read SMS messages or OTP codes.',
          te: 'ఫోటో ఎడిటింగ్ యాప్‌కు SMS లేదా OTP చదవాల్సిన అవసరం లేదు.',
          hi: 'फ़ोटो ऐप को SMS या OTP पढ़ने की कोई वैध आवश्यकता नहीं होती।',
        },
      },
    ],
  },
  {
    id: 'social_engineering',
    badgeTitle: { en: 'Scam Deflector', te: 'సోషల్ ఇంజనీరింగ్ రక్షణ', hi: 'सोशल इंजीनियरिंग ढाल' },
    title: {
      en: 'Social Engineering Awareness',
      te: 'సోషల్ ఇంజనీరింగ్ అవగాహన',
      hi: 'सोशल इंजीनियरिंग जागरूकता',
    },
    summary: {
      en: 'Stay calm when callers impersonate banks, police, relatives, or tech support.',
      te: 'బ్యాంకులు, పోలీసులు లేదా బంధువుల పేరుతో వచ్చే మోసపూరిత కాల్స్ పట్ల జాగ్రత్తగా ఉండండి.',
      hi: 'बैंक, पुलिस या रिश्तेदारों के नाम पर आने वाली धोखाधड़ी कॉल से सावधान रहें।',
    },
    lessons: {
      en: [
        'Attackers impersonate trusted authorities (banks, telecom, police, courier) to bypass your skepticism.',
        'Voice calls claiming "your relative is in trouble" or "digital arrest" are high-pressure scams — hang up and verify via a known number.',
        'Never share one-time passwords (OTPs) or screen-sharing access with anyone who calls you first.',
      ],
      te: [
        'మోసగాళ్లు నమ్మకాన్ని పొందేందుకు బ్యాంక్, పోలీస్ లేదా కొరియర్ అధికారులుగా నటిస్తారు.',
        '"డిజిటల్ అరెస్ట్" లేదా "మీ బంధువు ప్రమాదంలో ఉన్నారు" వంటి బెదిరింపు కాల్స్ వచ్చినప్పుడు కట్ చేసి స్వయంగా ధృవీకరించండి.',
        'మీకు కాల్ చేసిన వ్యక్తులకు OTP లేదా స్క్రీన్-షేరింగ్ యాక్సెస్ ఎప్పుడూ ఇవ్వకండి.',
      ],
      hi: [
        'धोखेबाज़ विश्वास जीतने के लिए बैंक, पुलिस या कूरियर अधिकारी बनकर बात करते हैं।',
        '"डिजिटल अरेस्ट" जैसी धमकी वाली कॉल पर घबराएँ नहीं — कॉल काटकर आधिकारिक नंबर पर जाँचें।',
        'सामने से कॉल करने वाले किसी व्यक्ति को OTP या स्क्रीन-शेयरिंग कभी न दें।',
      ],
    },
    quiz: [
      {
        question: {
          en: 'Someone claims to be a bank manager and asks for your OTP to stop a fake transaction. Correct action?',
          te: 'బ్యాంక్ మేనేజర్‌నని చెప్పి నకిలీ లావాదేవీ ఆపడానికి OTP అడిగారు. సరైన చర్య ఏమిటి?',
          hi: 'कोई बैंक मैनेजर बनकर लेनदेन रोकने के लिए OTP माँगे तो क्या करना चाहिए?',
        },
        options: {
          en: ['Read the OTP quickly', 'Hang up and call the official number printed on your card/bank website', 'Send your debit card photo'],
          te: ['వెంటనే OTP చెప్పాలి', 'కాల్ కట్ చేసి మీ కార్డ్‌పై ఉన్న అధికారిక నంబర్‌కు కాల్ చేయాలి', 'కార్డ్ ఫోటో పంపాలి'],
          hi: ['तुरंत OTP बता दें', 'कॉल काटकर कार्ड या आधिकारिक वेबसाइट के नंबर पर कॉल करें', 'कार्ड की फोटो भेजें'],
        },
        correctIndex: 1,
        explanation: {
          en: 'Real bank employees never ask for OTPs, PINs, or CVVs to cancel a transaction.',
          te: 'నిజమైన బ్యాంక్ సిబ్బంది లావాదేవీ రద్దు చేయడానికి OTP ఎప్పుడూ అడగరు.',
          hi: 'असली बैंक कर्मचारी कभी OTP, PIN या CVV नहीं माँगते।',
        },
      },
    ],
  },
  {
    id: 'safe_browsing',
    badgeTitle: { en: 'Browser Pro', te: 'సురక్షిత బ్రౌజర్ నిపుణుడు', hi: 'सुरक्षित ब्राउज़िंग प्रो' },
    title: {
      en: 'Safe Browsing',
      te: 'సురక్షిత బ్రౌజింగ్',
      hi: 'सुरक्षित ब्राउज़िंग',
    },
    summary: {
      en: 'Avoid malicious downloads, pop-up scareware, and risky public Wi-Fi.',
      te: 'ప్రమాదకర డౌన్‌లోడ్‌లు, నకిలీ పాప్-అప్‌లు మరియు పబ్లిక్ Wi-Fi ప్రమాదాల నుండి రక్షించుకోండి.',
      hi: 'ख़तरनाक डाउनलोड, नकली पॉप-अप और पब्लिक Wi-Fi के जोखिम से बचें।',
    },
    lessons: {
      en: [
        'Download software and mobile apps only from official vendor websites or trusted app stores.',
        'Browser pop-ups screaming "Your device has 5 viruses!" are fake scareware ads — simply close the tab.',
        'Check file extensions before opening attachments (.exe, .apk, .scr, .bat from strangers are risky).',
      ],
      te: [
        'సాఫ్ట్‌వేర్ మరియు యాప్‌లను అధికారిక వెబ్‌సైట్లు లేదా స్టోర్ల నుండే డౌన్‌లోడ్ చేయండి.',
        '"మీ ఫోన్‌లో 5 వైరస్‌లు ఉన్నాయి!" అనే పాప్-అప్‌లు నకిలీవి — ట్యాబ్‌ను మూసివేయండి.',
        'తెలియని వారి నుండి వచ్చే .apk లేదా .exe ఫైళ్లను ఎప్పుడూ ఓపెన్ చేయకండి.',
      ],
      hi: [
        'सॉफ़्टवेयर और ऐप केवल आधिकारिक वेबसाइट या ऐप स्टोर से ही डाउनलोड करें।',
        '"आपके फ़ोन में 5 वायरस हैं!" जैसे पॉप-अप नकली होते हैं — बस टैब बंद करें।',
        'अनजान लोगों से आई .apk या .exe फ़ाइलें कभी न खोलें।',
      ],
    },
    quiz: [
      {
        question: {
          en: 'A website pop-up flashes red claiming your computer is infected and tells you to call a toll-free number.',
          te: 'వెబ్‌సైట్‌లో "కంప్యూటర్‌లో వైరస్ ఉంది, వెంటనే కాల్ చేయండి" అని పాప్-అప్ వచ్చింది.',
          hi: 'एक पॉप-अप दिखाता है कि कंप्यूटर में वायरस है और तुरंत कॉल करने को कहता है।',
        },
        options: {
          en: ['Call the number immediately', 'Close the browser tab/window without downloading anything', 'Enter your credit card for cleanup'],
          te: ['వెంటనే కాల్ చేయాలి', 'ఏమీ డౌన్‌లోడ్ చేయకుండా బ్రౌజర్ ట్యాబ్ మూసివేయాలి', 'క్లీనప్ కోసం కార్డ్ వివరాలు ఇవ్వాలి'],
          hi: ['तुरंत कॉल करें', 'कुछ डाउनलोड किए बिना टैब बंद कर दें', 'सफ़ाई के लिए कार्ड विवरण दें'],
        },
        correctIndex: 1,
        explanation: {
          en: 'Real antivirus programs do not warn you through flashing random browser pop-ups with phone numbers.',
          te: 'నిజమైన యాంటీవైరస్ ప్రోగ్రామ్‌లు బ్రౌజర్ పాప్-అప్‌లో ఫోన్ నంబర్లు ఇవ్వవు.',
          hi: 'असली एंटीवायरस रैंडम ब्राउज़र पॉप-अप में फ़ोन नंबर नहीं दिखाते।',
        },
      },
    ],
  },
  {
    id: 'identity_theft',
    badgeTitle: { en: 'ID Defender', te: 'గుర్తింపు రక్షకుడు', hi: 'पहचान रक्षक' },
    title: {
      en: 'Identity Theft Prevention',
      te: 'గుర్తింపు చోరీ నివారణ',
      hi: 'पहचान की चोरी से बचाव',
    },
    summary: {
      en: 'Protect government IDs, SIM cards, and personal documents from misuse.',
      te: 'ప్రభుత్వ గుర్తింపు కార్డులు, సిమ్ కార్డులు మరియు వ్యక్తిగత పత్రాలను రక్షించుకోండి.',
      hi: 'सरकारी आईडी, सिम कार्ड और निजी दस्तावेज़ों के दुरुपयोग को रोकें।',
    },
    lessons: {
      en: [
        'When sharing ID photocopies for hotels or verification, write the purpose and date across the copy.',
        'If your mobile signal suddenly disappears for hours without outage, contact your carrier to rule out SIM swap.',
        'Keep transaction notifications enabled so you notice unauthorized activity right away.',
      ],
      te: [
        'ఐడి కాపీ ఇచ్చేటప్పుడు దానిపై తేదీ మరియు ఉద్దేశ్యం (purpose) స్పష్టంగా రాయండి.',
        'అనూహ్యంగా మొబైల్ సిగ్నల్ పూర్తిగా పోతే SIM swap అనుమానంతో ఆపరేటర్‌ను సంప్రదించండి.',
        'ప్రతి లావాదేవీకి అలర్ట్‌లు ఆన్ ఉంచండి.',
      ],
      hi: [
        'आईडी कॉपी देते समय उस पर तारीख और उद्देश्य स्पष्ट रूप से लिखें।',
        'बिना कारण मोबाइल नेटवर्क अचानक बंद हो जाए तो SIM स्वैप जाँचने के लिए ऑपरेटर से संपर्क करें।',
        'हर बैंक लेनदेन के लिए अलर्ट चालू रखें।',
      ],
    },
    quiz: [
      {
        question: {
          en: 'Why should you write the date and purpose across a photocopy of your ID?',
          te: 'ఐడి జిరాక్స్ కాపీపై తేదీ మరియు ఉద్దేశ్యం ఎందుకు రాయాలి?',
          hi: 'आईडी फ़ोटोकॉपी पर तारीख और उद्देश्य क्यों लिखना चाहिए?',
        },
        options: {
          en: ['To decorate the page', 'To prevent someone from reusing it for unauthorized loans or SIM cards', 'It makes printing cheaper'],
          te: ['అందంగా కనిపించడానికి', 'దానిని నకిలీ రుణాలు లేదా సిమ్ కార్డుల కోసం దుర్వినియోగం చేయకుండా', 'ప్రింటింగ్ ఖర్చు తగ్గించడానికి'],
          hi: ['पेज सजाने के लिए', 'ताकि कोई उसका दुरुपयोग नकली लोन या सिम के लिए न कर सके', 'प्रिंटिंग सस्ती करने के लिए'],
        },
        correctIndex: 1,
        explanation: {
          en: 'Marking purpose and date limits unauthorized reuse of submitted KYC documents.',
          te: 'ఉద్దేశ్యం మరియు తేదీ రాయడం వల్ల ఆ డాక్యుమెంట్‌ను వేరే చోట దుర్వినియోగం చేయలేరు.',
          hi: 'उद्देश्य और तारीख लिखने से दस्तावेज़ का अन्य जगह दुरुपयोग रुकता है।',
        },
      },
    ],
  },
  {
    id: 'financial_fraud',
    badgeTitle: { en: 'Payment Sentinel', te: 'చెల్లింపు రక్షకుడు', hi: 'भुगतान रक्षक' },
    title: {
      en: 'Financial Fraud Awareness',
      te: 'ఆర్థిక మోసాల అవగాహన',
      hi: 'वित्तीय धोखाधड़ी जागरूकता',
    },
    summary: {
      en: 'Master UPI/QR safety, card security, and rapid 1930 emergency response.',
      te: 'UPI/QR భద్రత, కార్డ్ రక్షణ మరియు 1930 తక్షణ స్పందన గురించి తెలుసుకోండి.',
      hi: 'UPI/QR सुरक्षा, कार्ड बचाव और 1930 त्वरित सहायता के बारे में सीखें।',
    },
    lessons: {
      en: [
        'Golden rule of UPI: You NEVER scan a QR code or enter your UPI PIN to receive money.',
        'Set sensible daily online transaction limits on debit/credit cards and UPI apps.',
        'In India, call National Cyber Crime Helpline 1930 and file at cybercrime.gov.in immediately after financial fraud.',
      ],
      te: [
        'UPI ముఖ్య నియమం: డబ్బు పొందడానికి QR స్కాన్ చేయడం లేదా UPI PIN వేయడం ఎప్పుడూ అవసరం లేదు.',
        'కార్డులు మరియు UPI యాప్‌లలో రోజువారీ లావాదేవీ పరిమితులను (limits) సెట్ చేసుకోండి.',
        'భారతదేశంలో ఆర్థిక మోసం జరిగితే వెంటనే 1930 కు కాల్ చేసి cybercrime.gov.in లో ఫిర్యాదు చేయండి.',
      ],
      hi: [
        'UPI का सुनहरा नियम: पैसे प्राप्त करने के लिए कभी QR स्कैन या UPI PIN डालने की ज़रूरत नहीं होती।',
        'डेबिट/क्रेडिट कार्ड और UPI ऐप पर दैनिक लेनदेन सीमा निर्धारित करें।',
        'भारत में वित्तीय धोखाधड़ी होने पर तुरंत 1930 पर कॉल करें और cybercrime.gov.in पर रिपोर्ट करें।',
      ],
    },
    quiz: [
      {
        question: {
          en: 'A buyer on a classifieds site sends a QR code and says "Scan and enter your UPI PIN to receive ₹8,000." True?',
          te: 'కొనుగోలుదారు QR కోడ్ పంపి "₹8,000 పొందడానికి స్కాన్ చేసి UPI PIN వేయండి" అన్నాడు. ఇది నిజమా?',
          hi: 'एक खरीदार QR भेजकर कहता है "₹8,000 पाने के लिए स्कैन करके UPI PIN डालें।" क्या यह सही है?',
        },
        options: {
          en: ['True, QR codes deposit money when you enter PIN', 'False — scanning and entering UPI PIN SENDS money from your account', 'Only safe at night'],
          te: ['నిజం', 'అబద్ధం — UPI PIN వేస్తే మీ ఖాతా నుండి డబ్బు పోతుంది', 'రాత్రిపూట మాత్రమే సురక్షితం'],
          hi: ['सही है', 'ग़लत — UPI PIN डालने से आपके खाते से पैसे कट जाएँगे', 'केवल रात में सुरक्षित'],
        },
        correctIndex: 1,
        explanation: {
          en: 'Entering your UPI PIN strictly authorizes sending money out of your bank account.',
          te: 'UPI PIN ఎప్పుడూ మీ ఖాతా నుండి డబ్బు పంపడానికే ఉపయోగపడుతుంది.',
          hi: 'UPI PIN केवल आपके बैंक खाते से पैसे भेजने की अनुमति देता है।',
        },
      },
    ],
  },
];
