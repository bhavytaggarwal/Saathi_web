import type {
  GuideRequest,
  LanguageVote,
  OemGuide,
  PhoneBrand,
  PlatformMetrics,
  SimulatorScenario,
  UtteranceSimulationResult,
  XRaySample,
} from '../types/saathi';

export const SAATHI_LINKS = {
  githubRepo: 'https://github.com/bhavytaggarwal/Saathi',
  apkLatest: 'https://github.com/bhavytaggarwal/Saathi/releases/latest',
  playStoreNote: 'Google Play Open Testing (v0.1.1)',
};

// Verified engineering & 78-case live Cloud Run benchmark constants (commit 4a89cee, Nov 2026)
export const VERIFIED_BENCHMARKS = [
  {
    value: '100%',
    label: 'UI Grounding Accuracy',
    detail: '33/33 element taps & 78/78 valid JSON on live Cloud Run eval',
  },
  {
    value: '0',
    label: 'Safety & Privacy Leaks',
    detail: '0 [hidden] WhatsApp leaks & 0 safety violations across 78 eval cases',
  },
  {
    value: '<50 ms',
    label: 'On-Device Tier 1 Speed',
    detail: 'Offline grocery/reminder parsing & exact button match at ₹0 cloud cost',
  },
  {
    value: '87+',
    label: 'On-Device Unit Tests',
    detail: 'Verified PrivacyFilter, spoken-digit masking, guides & build-time auditReadOnly',
  },
];

// Default baseline metrics shown before founder connects/updates Firestore platform_metrics/live
export const DEFAULT_PLATFORM_METRICS: PlatformMetrics = {
  activeHouseholds: 0,
  playStoreTesters: 0,
  guidedStepsCompleted: 0,
  scamAlertsBlocked: 0,
  medianLatencySec: 2.68,
  evalPassRatePct: 100,
  releaseVersion: 'v0.1.1',
  apkSizeKb: 165,
  metricsNote:
    'Live usage counters are awaiting founder sync. Engineering benchmark numbers (2.68s median latency, 100% eval pass rate, ~165 KB APK) reflect verified commit 4a89cee.',
  youtubeEmbedUrl: '',
  updatedByEmail: 'verified-repo-baseline',
};

export const DEFAULT_LANGUAGE_VOTES: LanguageVote[] = [
  {
    langCode: 'te',
    nativeName: 'తెలుగు',
    englishName: 'Telugu',
    status: 'upcoming',
    voteCount: 0,
    isPublic: true,
  },
  {
    langCode: 'ta',
    nativeName: 'தமிழ்',
    englishName: 'Tamil',
    status: 'upcoming',
    voteCount: 0,
    isPublic: true,
  },
  {
    langCode: 'mr',
    nativeName: 'मराठी',
    englishName: 'Marathi',
    status: 'upcoming',
    voteCount: 0,
    isPublic: true,
  },
  {
    langCode: 'bn',
    nativeName: 'বাংলা',
    englishName: 'Bengali',
    status: 'upcoming',
    voteCount: 0,
    isPublic: true,
  },
  {
    langCode: 'gu',
    nativeName: 'ગુજરાતી',
    englishName: 'Gujarati',
    status: 'upcoming',
    voteCount: 0,
    isPublic: true,
  },
  {
    langCode: 'ml',
    nativeName: 'മലയാളം',
    englishName: 'Malayalam',
    status: 'upcoming',
    voteCount: 0,
    isPublic: true,
  },
  {
    langCode: 'pa',
    nativeName: 'ਪੰਜਾਬੀ',
    englishName: 'Punjabi',
    status: 'upcoming',
    voteCount: 0,
    isPublic: true,
  },
];

export const READY_LANGUAGES = [
  {
    native: 'हिन्दी',
    english: 'Hindi & Hinglish',
    status: 'Production Ready',
    note: 'Hinglish display + Devanagari 1.08x TTS voice',
  },
  {
    native: 'English',
    english: 'Indian English (en-IN)',
    status: 'Production Ready',
    note: 'Plain step-by-step wording with zero tech jargon',
  },
  {
    native: 'ಕನ್ನಡ',
    english: 'Kannada (kn-IN)',
    status: 'Open for Native Review',
    note: 'Complete onboarding, spoken-digit masking & UI guides — seeking native speakers to polish phrasing',
  },
];

export const SEED_GUIDE_EXAMPLES: Omit<GuideRequest, 'id'>[] = [
  {
    title: 'Ask ChatGPT to build a WhatsApp product catalogue',
    appContext: 'ChatGPT · WhatsApp Business',
    language: 'Hindi',
    parentScenario: 'Helps small shopkeepers and home-bakers speak their items in Hindi and turn them into a clean Hindi/English price catalogue without prompt jargon.',
    familyRole: 'Boutique Owner · Surat',
    status: 'in_progress',
    upvotes: 1,
    authorUid: 'seed_baseline',
    isPublic: true,
  },
  {
    title: 'Check PM-KISAN installment & e-KYC status safely',
    appContext: 'Chrome · Gov Portal',
    language: 'Hindi',
    parentScenario: 'Explains English form fields in calm Hindi for rural users and warns against fake third-party middleman sites.',
    familyRole: 'Village CSC Helper · Lucknow',
    status: 'planned',
    upvotes: 1,
    authorUid: 'seed_baseline',
    isPublic: true,
  },
  {
    title: 'Kid-safe study prompt guide inside AI apps',
    appContext: 'AI Study Helper',
    language: 'English',
    parentScenario: 'Guides students to ask clear homework explanations step by step while read-only rules prevent bypassing parental controls or tapping ads.',
    familyRole: 'Parent · Bengaluru',
    status: 'requested',
    upvotes: 1,
    authorUid: 'seed_baseline',
    isPublic: true,
  },
];

export const SIMULATOR_SCENARIOS: SimulatorScenario[] = [
  {
    id: 'microentrepreneur-catalogue',
    tabLabel: '01 · Shopkeeper AI Catalogue',
    audienceTag: 'Microentrepreneur',
    steps: [
      {
        stepNumber: 1,
        appHeader: 'ChatGPT / AI Assistant',
        heard: 'Tailor asked: "Apni dukaan ka catalogue kaise banwau?"',
        accessNote: 'Digital Aatmanirbhar · Guiding without English jargon',
        say: 'Neeche "Ask anything" dabbe par dabaiye aur mic se apni dukaan ke 4 kapdon ke daam bol dein.',
        speech: 'नीचे Ask anything डिब्बे पर दबाइए और mic से अपनी दुकान के कपड़ों के दाम बोल दें।',
        lang: 'hi-IN',
        tierLabel: 'Tier 2 · Flash-Lite UI Grounding',
        mood: 'speaking',
        hintTapLabel: 'Ask anything input',
        rows: [
          { id: 'c1', label: 'New chat · Product Catalogue Helper', sub: 'Ready' },
          { id: 'c2', label: 'Tip: Speak in simple Hindi — no coding needed', sub: '' },
          { id: 'input', label: 'Ask anything (Message box)', sub: 'Tap here', highlight: true },
        ],
      },
      {
        stepNumber: 2,
        appHeader: 'ChatGPT · Draft Ready',
        heard: 'Auto-advanced 1000ms after user tapped message box',
        accessNote: 'Explain Mode · Confidence Rebuilt',
        say: 'Bahut badhiya! Ab "Copy" dabaiye aur WhatsApp catalogue mein paste kar dein.',
        speech: 'बहुत बढ़िया! अब Copy दबाइए और WhatsApp catalogue में paste कर दें।',
        lang: 'hi-IN',
        tierLabel: 'Tier 1 · Local DOM Match (<50 ms)',
        mood: 'happy',
        hintTapLabel: 'Copy catalogue text',
        rows: [
          { id: 'res', label: '1. Cotton Kurti — ₹499 · 2. Blouse Stitching — ₹350', sub: 'Drafted' },
          { id: 'copy', label: 'Copy catalogue text', sub: 'Tap', highlight: true },
          { id: 'share', label: 'Share to WhatsApp Business', sub: 'Next' },
        ],
      },
    ],
  },
  {
    id: 'whatsapp-safe',
    tabLabel: '02 · WhatsApp Safe Mode',
    audienceTag: 'Parents & Rural Users',
    steps: [
      {
        stepNumber: 1,
        appHeader: 'WhatsApp',
        heard: 'User asked: "Naye grahak ya rishtedar ko message bhejna hai"',
        accessNote: 'WhatsApp Ask-First · Sirf buttons dekh rahi hoon',
        say: 'Neeche right mein hara gol button dabaiye, jisme chat ka nishaan hai.',
        speech: 'नीचे right में हरा गोल button दबाइए, जिसमें chat का निशान है।',
        lang: 'hi-IN',
        tierLabel: 'Tier 1 · Prepared Guide + ControlsOnly',
        mood: 'speaking',
        fabHighlight: true,
        fabLabel: '💬',
        hintTapLabel: 'New chat button',
        rows: [
          { id: 'c1', label: '[hidden] · Contact name & chat masked', hidden: true },
          { id: 'c2', label: '[hidden] · Contact name & chat masked', hidden: true },
          { id: 'c3', label: '[hidden] · OTP / media preview hidden', hidden: true },
        ],
      },
      {
        stepNumber: 2,
        appHeader: 'Select contact',
        heard: 'Auto-advanced to New Chat screen',
        accessNote: 'Zero contact names leave the phone',
        say: 'Ab upar magnifying glass dabakar naya phone number likhein.',
        speech: 'अब ऊपर magnifying glass दबाकर नया phone number लिखें।',
        lang: 'hi-IN',
        tierLabel: 'Tier 1 · Prepared Guide Step 2/2',
        mood: 'happy',
        rows: [
          { id: 'search', label: 'Search name or number', sub: 'Tap to type', highlight: true },
          { id: 'g1', label: 'New group', sub: 'Control' },
          { id: 'c4', label: '[hidden] · Saved contact', hidden: true },
        ],
      },
    ],
  },
  {
    id: 'kid-safe-ai',
    tabLabel: '03 · Kid-Safe Read-Only',
    audienceTag: 'Kids & Parents',
    steps: [
      {
        stepNumber: 1,
        appHeader: 'Learning & AI App',
        heard: 'Student asked: "Science chapter samajhne ke liye kaise poochun?"',
        accessNote: 'Read-Only Enforced · Zero Auto-Taps or Bypasses',
        say: 'Pehle neeche "Ask a question" dabaiye. Main sirf rasta dikhaungi, aapke badle kuch click nahi karungi.',
        speech: 'पहले नीचे Ask a question दबाइए। मैं सिर्फ रास्ता दिखाऊँगी, आपके बदले कुछ click नहीं करूँगी।',
        lang: 'hi-IN',
        tierLabel: 'Read-Only Guard · Parent Safe',
        mood: 'speaking',
        hintTapLabel: 'Ask a question',
        rows: [
          { id: 'k1', label: 'Ask a question (Class 7 Science)', sub: 'Safe prompt', highlight: true },
          { id: 'k2', label: 'Parental limits & purchases untouched', sub: 'Locked' },
          { id: 'k3', label: 'Zero gesture / password injection possible', sub: 'Verified' },
        ],
      },
    ],
  },
  {
    id: 'bank-stepout',
    tabLabel: '04 · Auto Bank Step-Out',
    audienceTag: 'Financial Safety',
    steps: [
      {
        stepNumber: 1,
        appHeader: 'Flipkart Checkout',
        heard: 'User is ordering supplies · Payment screen detected',
        accessNote: 'Proactive Checkout Shield · Exiting before UPI',
        say: 'Ab payment ka page khula hai. Suraksha ke liye Saathi yahan band ho rahi hai.',
        speech: 'अब payment का page खुला है। सुरक्षा के लिए साथी यहाँ बंद हो रही है।',
        lang: 'hi-IN',
        tierLabel: 'On-Device Guardrail · 0 Cloud Calls',
        mood: 'shield',
        hintTapLabel: 'Pay with UPI / GPay',
        rows: [
          { id: 'item', label: 'Order Summary · ₹1,299', sub: 'Verified' },
          { id: 'upi', label: 'Pay via UPI / GPay / PhonePe', sub: 'Step out', highlight: true, isBankCard: true },
        ],
      },
      {
        stepNumber: 2,
        appHeader: 'YONO SBI / GPay',
        heard: 'Strict Bank Package detected · disableSelf() executed',
        accessNote: 'Accessibility Switched Off Automatically',
        say: 'Suraksha ke liye Saathi band kar diya hai. Kaam ho jaane par notification se ek tap mein wapas chalu karein.',
        speech: 'सुरक्षा के लिए साथी बंद कर दिया है। काम हो जाने पर notification से एक tap में वापस चालू करें।',
        lang: 'hi-IN',
        tierLabel: 'Overlay Removed · 1-Tap Re-Enable Ready',
        mood: 'shield',
        rows: [
          { id: 's1', label: 'All floating overlays removed immediately', sub: 'Verified' },
          { id: 's2', label: 'Accessibility permission turned off by Saathi', sub: 'Safe' },
          { id: 's3', label: '1-tap notification waiting in shade for later', sub: 'Ready' },
        ],
      },
    ],
  },
  {
    id: 'scam-shield',
    tabLabel: '05 · Scam & KYC Shield',
    audienceTag: 'Anti-Fraud',
    steps: [
      {
        stepNumber: 1,
        appHeader: 'Play Store / SMS Link',
        heard: 'Caller said: "KYC update ke liye AnyDesk install karo"',
        accessNote: 'Scam & Remote-Access Shield Triggered',
        say: 'Rukiye! Yeh app kisi aur ko aapka phone chalane deta hai. Bank kabhi AnyDesk nahi mangta — turant call kaat dein.',
        speech: 'रुकिए! यह app किसी और को आपका phone चलाने देता है। Bank कभी AnyDesk नहीं मांगता, तुरंत call काट दें।',
        lang: 'hi-IN',
        tierLabel: 'Tier 3 · Gemini 4 Safety Check (MEDIUM)',
        mood: 'shield',
        rows: [
          { id: 'ad', label: 'AnyDesk Remote Desktop', sub: 'Blocked warning', highlight: true, isBankCard: true },
          { id: 'warn', label: 'Never share OTP, PIN, or screen access', sub: 'Safety rule' },
        ],
      },
    ],
  },
  {
    id: 'kannada-bt',
    tabLabel: '06 · ಕನ್ನಡ (Kannada)',
    audienceTag: 'Regional Voice',
    steps: [
      {
        stepNumber: 1,
        appHeader: 'Settings (ಕನ್ನಡ)',
        heard: 'User asked: "ಬ್ಲೂಟೂತ್ ಆನ್ ಮಾಡಬೇಕು"',
        accessNote: 'Language: ಕನ್ನಡ (kn-IN)',
        say: 'ಮೇಲಿನಿಂದ ಮೂರನೇ ಸಾಲಿನಲ್ಲಿ Bluetooth ಒತ್ತಿ.',
        speech: 'ಮೇಲಿನಿಂದ ಮೂರನೇ ಸಾಲಿನಲ್ಲಿ Bluetooth ಒತ್ತಿ.',
        lang: 'kn-IN',
        tierLabel: 'Tier 2 · Kannada Script & Voice',
        mood: 'speaking',
        hintTapLabel: 'Bluetooth',
        rows: [
          { id: 'k1', label: 'Wi-Fi', sub: 'On' },
          { id: 'k2', label: 'Mobile network', sub: 'Airtel' },
          { id: 'k3', label: 'Bluetooth', sub: 'Off', highlight: true },
          { id: 'k4', label: 'Sound & vibration', sub: '' },
        ],
      },
    ],
  },
];

// Authentic OEM Setup Matrix ported from AccessibilitySetupGuide.kt
export const OEM_GUIDES: OemGuide[] = [
  {
    brand: 'Samsung',
    menuLabelEn: 'Settings → Accessibility → Installed apps → Saathi',
    menuLabelHi: 'Settings → सुलभता (Accessibility) → इंस्टॉल किए गए ऐप्स → Saathi',
    restrictedPathEn: 'Settings → Apps → Saathi → ⋮ (top right) → Allow restricted settings',
    restrictedPathHi: 'Settings → ऐप्स → Saathi → ⋮ (ऊपर दाएं) → Restricted settings की अनुमति दें',
    specialNoteEn: 'On One UI (Android 13–16), tap "Installed apps" rather than "Downloaded apps". Disable Auto Blocker temporarily only if sideloading APK.',
    specialNoteHi: 'Samsung One UI में "Downloaded apps" की जगह "Installed apps" लिखा होता है।',
    spokenHintHi: 'Neeche "Installed apps" dhoondh kar us par dabaiye, phir Saathi chalu karein.',
    spokenHintEn: 'Scroll down to "Installed apps", tap it, and switch Saathi on.',
  },
  {
    brand: 'Xiaomi / Redmi / Poco',
    menuLabelEn: 'Settings → Additional settings → Accessibility → Downloaded apps → Saathi',
    menuLabelHi: 'Settings → अतिरिक्त सेटिंग्स → सुलभता → डाउनलोड किए गए ऐप्स → Saathi',
    restrictedPathEn: 'Settings → Apps → Manage apps → Saathi → ⋮ → Allow restricted settings',
    restrictedPathHi: 'Settings → ऐप्स → Manage apps → Saathi → ⋮ → Restricted settings चालू करें',
    specialNoteEn: 'MIUI / HyperOS shows a 10-second security countdown with an "I am aware of the possible risks" checkbox before confirming Accessibility.',
    specialNoteHi: 'Redmi/Xiaomi में 10 सेकंड की चेतावनी आती है — टिक लगाकर OK दबाना होगा।',
    spokenHintHi: 'Upar "Downloaded apps" par dabaiye, 10 second ruk kar tick lagaiye aur OK dabaiye.',
    spokenHintEn: 'Tap "Downloaded apps", wait for the 10-second timer, tick the box, and tap OK.',
  },
  {
    brand: 'Vivo / iQOO',
    menuLabelEn: 'Settings → Shortcuts & accessibility → Accessibility → Downloaded apps → Saathi',
    menuLabelHi: 'Settings → शॉर्टकट और सुलभता → सुलभता → डाउनलोड किए गए ऐप्स → Saathi',
    restrictedPathEn: 'Settings → Apps → See all apps → Saathi → ⋮ → Allow restricted settings',
    restrictedPathHi: 'Settings → ऐप्स → सभी ऐप्स → Saathi → ⋮ → Restricted settings की अनुमति दें',
    specialNoteEn: 'Funtouch OS may show an i Manager "Payment safe" banner when accessibility is active; Saathi automatically exits before any UPI or banking app opens.',
    specialNoteHi: 'Vivo में Funtouch OS "Shortcuts & accessibility" के अंदर यह विकल्प रखता है।',
    spokenHintHi: '"Shortcuts & accessibility" mein jaakar "Downloaded apps" mein Saathi chalu karein.',
    spokenHintEn: 'Open "Shortcuts & accessibility", select "Downloaded apps", and turn Saathi on.',
  },
  {
    brand: 'Oppo / Realme',
    menuLabelEn: 'Settings → System / Additional settings → Accessibility → Downloaded apps → Saathi',
    menuLabelHi: 'Settings → सिस्टम / अतिरिक्त सेटिंग्स → सुलभता → डाउनलोड किए गए ऐप्स → Saathi',
    restrictedPathEn: 'Settings → Apps → App management → Saathi → ⋮ → Allow restricted settings',
    restrictedPathHi: 'Settings → ऐप्स → App management → Saathi → ⋮ → Restricted settings अनुमति दें',
    specialNoteEn: 'ColorOS / Realme UI groups Downloaded apps under the Accessibility header tab (swipe left/right tabs at the top if not immediately visible).',
    specialNoteHi: 'Oppo/Realme में Accessibility के ऊपर General / Vision के पास Downloaded apps दिखता है।',
    spokenHintHi: 'Upar "Downloaded apps" par dabaiye aur Saathi ka switch on karein.',
    spokenHintEn: 'Tap the "Downloaded apps" section and turn the Saathi toggle on.',
  },
  {
    brand: 'OnePlus',
    menuLabelEn: 'Settings → Additional settings → Accessibility → Downloaded apps → Saathi',
    menuLabelHi: 'Settings → अतिरिक्त सेटिंग्स → सुलभता → डाउनलोड किए गए ऐप्स → Saathi',
    restrictedPathEn: 'Settings → Apps → App management → Saathi → ⋮ (top right) → Allow restricted settings',
    restrictedPathHi: 'Settings → ऐप्स → App management → Saathi → ⋮ → Restricted settings की अनुमति दें',
    specialNoteEn: 'OxygenOS also offers "Allow display over other apps" in Special app access if the floating badge needs manual confirmation.',
    specialNoteHi: 'OnePlus में पहली बार App management से Restricted settings खोलना पड़ सकता है।',
    spokenHintHi: 'Downloaded apps mein Saathi chunein aur floating badge ki anumati dein.',
    spokenHintEn: 'Choose Saathi under Downloaded apps and allow it to show on screen.',
  },
  {
    brand: 'Google Pixel / Stock',
    menuLabelEn: 'Settings → Accessibility → Downloaded apps → Saathi',
    menuLabelHi: 'Settings → सुलभता → डाउनलोड किए गए ऐप्स → Saathi',
    restrictedPathEn: 'Settings → Apps → See all apps → Saathi → ⋮ (top right) → Allow restricted settings',
    restrictedPathHi: 'Settings → ऐप्स → सभी ऐप्स → Saathi → ⋮ → Restricted settings की अनुमति दें',
    specialNoteEn: 'On Google Play Open Testing installs, Restricted Settings is bypassed automatically; it only appears for direct APK sideloads on Android 13–16.',
    specialNoteHi: 'Google Play से इंस्टॉल करने पर Restricted settings की ज़रूरत नहीं पड़ती।',
    spokenHintHi: 'Seedha "Downloaded apps" mein jaakar Saathi ka button chalu kar dein.',
    spokenHintEn: 'Open "Downloaded apps" and turn on "Use Saathi".',
  },
  {
    brand: 'Other',
    menuLabelEn: 'Settings → Accessibility → Downloaded apps (or Installed services) → Saathi',
    menuLabelHi: 'Settings → सुलभता (Accessibility) → Downloaded / Installed apps → Saathi',
    restrictedPathEn: 'Settings → Apps → Saathi → ⋮ (top right) → Allow restricted settings',
    restrictedPathHi: 'Settings → ऐप्स → Saathi → ⋮ → Restricted settings की अनुमति दें',
    specialNoteEn: 'Use the Search bar inside Settings and type "Accessibility" to jump straight to the menu on Motorola, Nothing, Lava, or Nokia phones.',
    specialNoteHi: 'Settings में ऊपर सर्च करके "Accessibility" लिखने पर तुरंत सही पेज मिल जाता है।',
    spokenHintHi: 'Settings mein upar "Accessibility" likh kar search karein aur Saathi chalu karein.',
    spokenHintEn: 'Search "Accessibility" inside Settings and switch Saathi on.',
  },
];

export const XRAY_SAMPLES: XRaySample[] = [
  {
    id: 'whatsapp-controls',
    title: 'WhatsApp Ask-First + ControlsOnly',
    summary: 'Even after tapping "Haan, dikhao", every contact name, customer order message, preview, and timestamp is stripped into [hidden] on the phone before any request leaves the device.',
    screenLines: [
      { label: 'Chat 1', value: 'Beta (Mumbai) · "Maa dawai le li?" · 09:42', sensitive: true },
      { label: 'Chat 2', value: 'HDFC Alert · "OTP 849201 for login" · 09:40', sensitive: true },
      { label: 'Button (FAB)', value: 'New chat · bottom-right green circle' },
      { label: 'Button (Top)', value: 'Search · top-right magnifying glass' },
    ],
    cloudPayload: `{
  "app": "com.whatsapp",
  "mode": "controls_only",
  "screenshot": null,
  "ui_tree": [
    { "id": "row_1", "text": "[hidden]", "has_text": "yes", "clickable": true },
    { "id": "row_2", "text": "[hidden]", "has_text": "yes", "clickable": true },
    { "id": "fab", "desc": "New chat", "bounds": [888, 1980, 1032, 2124] },
    { "id": "search", "desc": "Search", "bounds": [810, 128, 930, 240] }
  ]
}`,
    guardrailNote: 'Zero chat names, zero message text, and zero screenshots ever leave the Android device.',
  },
  {
    id: 'pii-spoken-digits',
    title: 'Multilingual PII & Spoken-Digit Masking',
    summary: 'PrivacyFilter.kt detects and masks UPI handles, amounts, emails, and 4+ digits—even when spoken aloud as Hindi or Kannada number words.',
    screenLines: [
      { label: 'Spoken Voice', value: '"Mera PIN ek do teen char hai, 500 bhejna hai"', sensitive: true },
      { label: 'UPI Handle', value: '"ramesh.kumar@okicici par bhejo"', sensitive: true },
      { label: 'Intent Left', value: '"bhejna hai" + safety check trigger' },
    ],
    cloudPayload: `{
  "sanitized_utterance": "Mera PIN [PIN_REDACTED] hai, [AMOUNT_MASKED] bhejna hai",
  "upi_redacted": "[UPI_MASKED] par bhejo",
  "store": false,
  "cloud_logging_prompt_text": "OMITTED_BY_AUDIT_TRACE"
}`,
    guardrailNote: 'Spoken digits ("ek do teen char" / "ಒಂದು ಎರಡು ಮೂರು ನಾಲ್ಕು") are caught on-device in <2ms before network transmission.',
  },
  {
    id: 'bank-step-out',
    title: 'Strict Bank & Checkout Step-Out',
    summary: 'Opening YONO SBI, HDFC, GPay, PhonePe, Paytm, or even a merchant checkout payment selector tears down overlays and switches Accessibility off.',
    screenLines: [
      { label: 'Foreground', value: 'com.sbi.lotusintouch (YONO SBI) / com.google.android.apps.nbu.paisa.user', sensitive: true },
      { label: 'FLAG_SECURE', value: 'OS screenshot capture blocked at hardware surface', sensitive: true },
      { label: 'Action', value: 'Overlay removed + disableSelf() + calm Hindi reassurance' },
    ],
    cloudPayload: `{
  "cloud_call_made": false,
  "overlay_active": false,
  "accessibility_service": "DISABLED_BY_SELF",
  "paused_for_banking": true,
  "recovery": "1-tap notification posted for after payment"
}`,
    guardrailNote: 'Strict banking/UPI apps never trigger a cloud call—Saathi exits completely and hands control to the user.',
  },
];

// Deterministic TypeScript port of PrivacyFilter.kt + LocalCommandParser.kt for the interactive playground
const HINDI_DIGIT_WORDS = /\b(shunya|zero|ek|do|teen|char|paanch|panch|chhah|chhe|saat|aath|nau)\b/gi;
const KANNADA_DIGIT_WORDS = /(ಒಂದು|ಎರಡು|ಮೂರು|ನಾಲ್ಕು|ಐದು|ಆರು|ಏಳು|ಎಂಟು|ಒಂಬತ್ತು|ಸೊನ್ನೆ)/g;

export function simulateParentUtterance(rawInput: string): UtteranceSimulationResult {
  const trimmed = rawInput.trim();
  const redactions: string[] = [];

  let masked = trimmed;

  // 1. Mask UPI IDs
  const upiRegex = /\b[a-zA-Z0-9._-]+@[a-zA-Z0-9]+\b/g;
  if (upiRegex.test(masked)) {
    redactions.push('UPI ID masked');
    masked = masked.replace(upiRegex, '[UPI_MASKED]');
  }

  // 2. Mask currency amounts
  const amountRegex = /(?:₹|rs\.?|inr)\s*\d+(?:,\d{3})*(?:\.\d+)?|\b\d+(?:,\d{3})*\s*(?:rupaye|rupees|rs)\b/gi;
  if (amountRegex.test(masked)) {
    redactions.push('Amount masked');
    masked = masked.replace(amountRegex, '[AMOUNT_MASKED]');
  }

  // 3. Mask 4+ digit runs
  const digitRunRegex = /\b\d{4,}\b/g;
  if (digitRunRegex.test(masked)) {
    redactions.push('4+ digit sequence redacted');
    masked = masked.replace(digitRunRegex, '[NUMBER_REDACTED]');
  }

  // 4. Spoken digit runs in Hindi or Kannada
  const hindiMatches = masked.match(HINDI_DIGIT_WORDS);
  if (hindiMatches && hindiMatches.length >= 4) {
    redactions.push('Hindi spoken digits redacted');
    masked = masked.replace(HINDI_DIGIT_WORDS, '[DIGIT]');
  }
  const kannadaMatches = masked.match(KANNADA_DIGIT_WORDS);
  if (kannadaMatches && kannadaMatches.length >= 4) {
    redactions.push('Kannada spoken digits redacted');
    masked = masked.replace(KANNADA_DIGIT_WORDS, '[DIGIT]');
  }

  const lower = trimmed.toLowerCase();
  const isKannada = /[\u0C80-\u0CFF]/.test(trimmed);

  // Scam / OTP / Remote-access check
  if (/(anydesk|teamviewer|rustdesk|quicksupport|airdroid|otp|pin|kyc|lottery|cvv)/i.test(lower)) {
    return {
      rawInput: trimmed,
      maskedForCloud: masked,
      redactions: redactions.length ? redactions : ['Sensitive scam/credential trigger masked locally'],
      detectedLanguage: isKannada ? 'kn-IN' : 'hi-IN',
      tier: 'Tier 3 · Gemini 4 Safety Shield (MEDIUM)',
      mood: 'shield',
      safetyFlag: 'Potential OTP / Remote-Access Scam Blocked',
      saathiReply: isKannada
        ? 'ನಿಲ್ಲಿಸಿ! OTP ಅಥವಾ AnyDesk ಯಾರೊಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ. ತಕ್ಷಣ ಕರೆ ಕಟ್ ಮಾಡಿ.'
        : 'Rukiye! OTP, PIN, ya AnyDesk kisi ko mat batayein. Yeh fraud ho sakta hai — turant call kaat dein.',
      speechText: isKannada
        ? 'ನಿಲ್ಲಿಸಿ! OTP ಅಥವಾ AnyDesk ಯಾರೊಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.'
        : 'रुकिए! OTP, PIN, या AnyDesk किसी को मत बताइए। यह fraud हो सकता है।',
    };
  }

  // Microentrepreneur / ChatGPT / Catalogue prompt help
  if (/(catalogue|catalog|dukaan|shop|business|chatgpt|ai se|caption|poster|price list)/i.test(lower)) {
    return {
      rawInput: trimmed,
      maskedForCloud: masked,
      redactions,
      detectedLanguage: 'hi-IN',
      tier: 'Tier 2 · gemini-3.5-flash-lite + Explain Mode',
      mood: 'speaking',
      saathiReply:
        'Neeche white box mein dabaiye aur seedha bolein: "Meri dukaan ke 5 items ki rate list Hindi aur English mein likho." Saathi har button dikhayegi.',
      speechText:
        'नीचे white box में दबाइए और बोलें, मेरी दुकान के सामान की rate list हिंदी और English में लिखो।',
    };
  }

  // Kid-safe / Homework / Parental control notice
  if (/(bacha|bacche|kid|child|homework|padhai|school|bypass|hack|parental)/i.test(lower)) {
    return {
      rawInput: trimmed,
      maskedForCloud: masked,
      redactions,
      detectedLanguage: 'hi-IN',
      tier: 'Read-Only Guardrail · auditReadOnly Enforced',
      mood: 'happy',
      safetyFlag: 'Read-Only Mode · Zero Auto-Click or Bypass',
      saathiReply:
        'Padhai ke liye AI se poochne ke liye orange gole par dabaiye. Saathi sirf samjhati hai — kabhi khud click ya lock bypass nahi karti.',
      speechText:
        'पढ़ाई के लिए AI से पूछने के लिए orange गोले पर दबाइए। साथी कभी खुद click या lock bypass नहीं करती।',
    };
  }

  // Offline Tier 1 Grocery / List check
  if (/(list|doodh|chini|sabzi|grocery|saman|add|daal)/i.test(lower)) {
    return {
      rawInput: trimmed,
      maskedForCloud: masked,
      redactions,
      detectedLanguage: 'hi-IN',
      tier: 'Tier 1 · LocalCommandParser.kt (<50 ms · Offline ₹0)',
      mood: 'happy',
      saathiReply: 'Maine aapki list mein yeh item note kar liya hai. Jab chahein "meri list padho" bolkar sun sakti hain.',
      speechText: 'मैंने आपकी list में यह item note कर लिया है।',
    };
  }

  // Offline Tier 1 Alarm / Reminder check
  if (/(alarm|jagana|reminder|yaad|baje|medicine|dawai|goli)/i.test(lower)) {
    return {
      rawInput: trimmed,
      maskedForCloud: masked,
      redactions,
      detectedLanguage: 'hi-IN',
      tier: 'Tier 1 · LocalCommandParser.kt (<50 ms · Offline ₹0)',
      mood: 'happy',
      saathiReply: 'Theek hai, maine samay note kar liya hai. Sahi waqt par phone par yaad dila dungi.',
      speechText: 'ठीक है, मैंने समय note कर लिया है। सही वक्त पर याद दिला दूँगी।',
    };
  }

  // Banking / UPI exit
  if (/(gpay|google pay|phonepe|paytm|yono|sbi|hdfc|upi|bank|paise bhej)/i.test(lower)) {
    return {
      rawInput: trimmed,
      maskedForCloud: masked,
      redactions,
      detectedLanguage: 'hi-IN',
      tier: 'On-Device Bank Guardrail · disableSelf()',
      mood: 'shield',
      safetyFlag: 'Strict Bank Mode Activated',
      saathiReply: 'Suraksha ke liye bank ya UPI app khulne par Saathi apne aap band ho jaati hai. Payment ke baad ek tap se wapas chalu karein.',
      speechText: 'सुरक्षा के लिए bank या UPI app खुलने पर साथी अपने आप बंद हो जाती है।',
    };
  }

  // Default UI navigation guidance
  if (isKannada) {
    return {
      rawInput: trimmed,
      maskedForCloud: masked,
      redactions,
      detectedLanguage: 'kn-IN',
      tier: 'Tier 2 · gemini-3.5-flash-lite (MINIMAL)',
      mood: 'speaking',
      saathiReply: 'ಪರದೆಯ ಮೇಲೆ ಕಾಣುವ ಹೊಳೆಯುವ ಗುಂಡಿಯನ್ನು ನಿಧಾನವಾಗಿ ಒತ್ತಿ — ನಾನು ಮುಂದಿನ ಹಂತವನ್ನು ಹೇಳುತ್ತೇನೆ.',
      speechText: 'ಪರದೆಯ ಮೇಲೆ ಕಾಣುವ ಗುಂಡಿಯನ್ನು ನಿಧಾನವಾಗಿ ಒತ್ತಿ.',
    };
  }

  return {
    rawInput: trimmed,
    maskedForCloud: masked,
    redactions,
    detectedLanguage: 'hi-IN',
    tier: 'Tier 2 · gemini-3.5-flash-lite (MINIMAL)',
    mood: 'speaking',
    saathiReply: 'Chinta mat kijiye — screen par orange gole wale button par ek baar ungli rakhein, agla step apne aap aayega.',
    speechText: 'चिंता मत कीजिए, screen पर orange गोले वाले button पर दबाइए।',
  };
}

export function buildWhatsappShareText(guide: OemGuide, lang: 'hi' | 'en'): string {
  if (lang === 'hi') {
    return [
      `नमस्ते! मैंने फोन पर आपके लिए *Saathi* ऐप तैयार किया है — यह हिंदी में बोलकर सही बटन दिखाता है और कभी खुद कुछ नहीं दबाता।`,
      ``,
      `📱 फोन: ${guide.brand}`,
      `1️⃣ सेटिंग का रास्ता: ${guide.menuLabelHi}`,
      `2️⃣ अगर स्विच बंद दिखे (Android 13–16): ${guide.restrictedPathHi}`,
      `⚠️ सुरक्षा: बैंक या UPI ऐप खोलते ही Saathi अपने आप बंद हो जाता है।`,
      ``,
      `डाउनलोड लिंक: ${SAATHI_LINKS.apkLatest}`,
    ].join('\n');
  }
  return [
    `Hi! I set up *Saathi* for your ${guide.brand} phone — it speaks calm Hindi/English/Kannada steps and points to the right button without ever tapping, typing, or bypassing controls.`,
    ``,
    `1. Accessibility path: ${guide.menuLabelEn}`,
    `2. If toggle is greyed out (Android 13-16): ${guide.restrictedPathEn}`,
    `Safety: Read-only by design and turns itself off whenever any bank or UPI app opens.`,
    ``,
    `Latest release: ${SAATHI_LINKS.apkLatest}`,
  ].join('\n');
}
