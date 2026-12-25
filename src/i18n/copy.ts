// Complete UI copy, system instructions, tool labels, and starter prompts in English, French, and Arabic (RTL).

export type AppLocale = 'en' | 'fr' | 'ar';

export interface CopyBundle {
  dir: 'ltr' | 'rtl';
  brand: string;
  tagline: string;
  heroTitle: string;
  heroLead: string;
  connectedLabel: string;
  disconnectLabel: string;
  signOutLabel: string;
  noWalletHint: string;
  moduleLabel: string;
  languageLabel: string;
  themeLabel: string;
  approvalLabel: string;
  transportLabel: string;
  attachmentsLabel: string;
  lightLabel: string;
  darkLabel: string;
  browserToolsLabel: string;
  mcpServerLabel: string;
  onLabel: string;
  offLabel: string;
  catalogTitle: string;
  allRegions: string;
  perNight: string;
  upToGuests: (count: number) => string;
  askAboutStay: string;
  bookWithAi: string;
  reservationsTitle: string;
  reservationsEmpty: string;
  cancelViaAi: string;
  statusConfirmed: string;
  statusCancelled: string;
  sdkSettingsTitle: string;
  siteKeyLabel: string;
  siteKeyPlaceholder: string;
  siteKeyApply: string;
  siteKeyHint: string;
  discoveryLabel: string;
  activeTransportLabel: string;
  moduleTitle: string;
  moduleIntro: string;
  modulePlaceholder: string;
  system: string;
  suggestions: string[];
  toolLabels: Record<string, string>;
  approvalCardReserve: string;
  approvalCardCancel: string;
  nightsLabel: (n: number) => string;
  guestsLabel: (n: number) => string;
  footerNote: string;
}

export const APP_COPY: Record<AppLocale, CopyBundle> = {
  en: {
    dir: 'ltr',
    brand: 'AtlasPass',
    tagline: 'Visitor-powered AI travel concierge',
    heroTitle: 'Curated stays, planned with your own AI.',
    heroLead: 'Search boutique stays, estimate trip budgets, and request reservations using your own ChatGPT, Claude, Gemini, or OpenRouter account via TensorPass AI Connect.',
    connectedLabel: 'Connected',
    disconnectLabel: 'Disconnect',
    signOutLabel: 'Sign out',
    noWalletHint: 'Connect your AI Wallet or sign in to run tools on your own plan.',
    moduleLabel: 'Module',
    languageLabel: 'Language',
    themeLabel: 'Theme',
    approvalLabel: 'Approval',
    transportLabel: 'Tools',
    attachmentsLabel: 'Attachments',
    lightLabel: 'Light',
    darkLabel: 'Dark',
    browserToolsLabel: 'Browser ToolSource',
    mcpServerLabel: 'MCP (/api/mcp)',
    onLabel: 'On',
    offLabel: 'Off',
    catalogTitle: 'Featured Stays',
    allRegions: 'All',
    perNight: '/ night',
    upToGuests: (n) => `Up to ${n} guests`,
    askAboutStay: 'Ask AI',
    bookWithAi: 'Reserve with AI',
    reservationsTitle: 'My Reservations',
    reservationsEmpty: 'No reservations yet. Ask the concierge to reserve a stay and approve the action card.',
    cancelViaAi: 'Cancel via AI',
    statusConfirmed: 'Confirmed',
    statusCancelled: 'Cancelled',
    sdkSettingsTitle: 'SDK & MCP Settings',
    siteKeyLabel: 'TensorPass Site Key',
    siteKeyPlaceholder: 'tpk_... (optional)',
    siteKeyApply: 'Apply',
    siteKeyHint: 'Add a site key to enable free answers, Sign in with TensorPass, and Explore listing.',
    discoveryLabel: 'MCP Discovery Card',
    activeTransportLabel: 'Active Transport',
    moduleTitle: 'AtlasPass Concierge',
    moduleIntro: 'Ask for coastal villas, wellness retreats, budget estimates, or place a booking.',
    modulePlaceholder: 'Find a coastal stay in Africa under $180/night…',
    system: 'You are the AtlasPass boutique travel concierge. Always call search_stays or get_stay_details before recommending properties. Use estimate_trip_budget for cost breakdowns. Never invent stay IDs, prices, or booking confirmations. Ask the visitor for missing details (check-in date, nights, guests, guest name) before calling reserve_stay.',
    suggestions: [
      'Find a coastal stay in Africa under $180/night',
      'Estimate a 4-night trip to Kyoto for 2 guests with $650 flights',
      'Compare Marrakech vs Lisbon for a 3-night design getaway',
    ],
    toolLabels: {
      search_stays: 'Searching boutique stays…',
      get_stay_details: 'Reading stay details…',
      estimate_trip_budget: 'Calculating trip budget…',
      reserve_stay: 'Preparing reservation…',
      cancel_reservation: 'Cancelling reservation…',
    },
    approvalCardReserve: 'Reservation request',
    approvalCardCancel: 'Cancellation request',
    nightsLabel: (n) => `${n} ${n === 1 ? 'night' : 'nights'}`,
    guestsLabel: (n) => `${n} ${n === 1 ? 'guest' : 'guests'}`,
    footerNote: 'Powered by your AI account — AtlasPass holds no provider API keys.',
  },
  fr: {
    dir: 'ltr',
    brand: 'AtlasPass',
    tagline: 'Concierge voyage propulsé par votre IA',
    heroTitle: 'Des séjours d’exception, planifiés avec votre propre IA.',
    heroLead: 'Explorez notre sélection de séjours, estimez votre budget et réservez avec votre compte ChatGPT, Claude, Gemini ou OpenRouter grâce à TensorPass AI Connect.',
    connectedLabel: 'Connecté',
    disconnectLabel: 'Déconnecter',
    signOutLabel: 'Se déconnecter',
    noWalletHint: 'Connectez AI Wallet ou votre compte pour exécuter les outils sur votre abonnement.',
    moduleLabel: 'Module',
    languageLabel: 'Langue',
    themeLabel: 'Thème',
    approvalLabel: 'Validation',
    transportLabel: 'Outils',
    attachmentsLabel: 'Fichiers',
    lightLabel: 'Clair',
    darkLabel: 'Sombre',
    browserToolsLabel: 'ToolSource navigateur',
    mcpServerLabel: 'MCP (/api/mcp)',
    onLabel: 'Actif',
    offLabel: 'Inactif',
    catalogTitle: 'Séjours à la une',
    allRegions: 'Tout',
    perNight: '/ nuit',
    upToGuests: (n) => `Jusqu’à ${n} pers.`,
    askAboutStay: 'Demander à l’IA',
    bookWithAi: 'Réserver avec l’IA',
    reservationsTitle: 'Mes réservations',
    reservationsEmpty: 'Aucune réservation pour le moment. Demandez au concierge de réserver un séjour puis validez la carte.',
    cancelViaAi: 'Annuler via l’IA',
    statusConfirmed: 'Confirmée',
    statusCancelled: 'Annulée',
    sdkSettingsTitle: 'Paramètres SDK & MCP',
    siteKeyLabel: 'Clé de site TensorPass',
    siteKeyPlaceholder: 'tpk_... (optionnel)',
    siteKeyApply: 'Appliquer',
    siteKeyHint: 'Ajoutez une clé de site pour activer les réponses gratuites et Sign in with TensorPass.',
    discoveryLabel: 'Carte de découverte MCP',
    activeTransportLabel: 'Transport actif',
    moduleTitle: 'Concierge AtlasPass',
    moduleIntro: 'Recherchez une villa côtière, une retraite bien-être, un budget ou créez une réservation.',
    modulePlaceholder: 'Trouve un séjour en bord de mer en Afrique à moins de 180 $/nuit…',
    system: 'Vous êtes le concierge voyage AtlasPass. Appelez toujours search_stays ou get_stay_details avant de recommander un lieu. Utilisez estimate_trip_budget pour le budget. N’inventez jamais d’identifiants ni de tarifs. Demandez les informations manquantes avant d’appeler reserve_stay. Répondez en français.',
    suggestions: [
      'Trouve un séjour côtier en Afrique sous 180 $/nuit',
      'Estime 4 nuits à Kyoto pour 2 personnes avec 650 $ de vol',
      'Compare Marrakech et Lisbonne pour un week-end design de 3 nuits',
    ],
    toolLabels: {
      search_stays: 'Recherche de séjours…',
      get_stay_details: 'Lecture des détails…',
      estimate_trip_budget: 'Calcul du budget…',
      reserve_stay: 'Préparation de la réservation…',
      cancel_reservation: 'Annulation de la réservation…',
    },
    approvalCardReserve: 'Demande de réservation',
    approvalCardCancel: 'Demande d’annulation',
    nightsLabel: (n) => `${n} ${n === 1 ? 'nuit' : 'nuits'}`,
    guestsLabel: (n) => `${n} ${n === 1 ? 'voyageur' : 'voyageurs'}`,
    footerNote: 'Propulsé par votre compte IA — AtlasPass ne stocke aucune clé API.',
  },
  ar: {
    dir: 'rtl',
    brand: 'AtlasPass',
    tagline: 'مساعد سفر ذكي يعمل بحسابك الشخصي للذكاء الاصطناعي',
    heroTitle: 'إقامات مختارة، خطّط لها بذكائك الاصطناعي الخاص.',
    heroLead: 'ابحث عن إقامات مميزة، احسب ميزانية الرحلة، وأنشئ الحجوزات باستخدام حسابك في ChatGPT أو Claude أو Gemini أو OpenRouter عبر TensorPass AI Connect.',
    connectedLabel: 'متصل',
    disconnectLabel: 'قطع الاتصال',
    signOutLabel: 'تسجيل الخروج',
    noWalletHint: 'اربط محفظة AI Wallet أو سجّل الدخول لتشغيل الأدوات على باقتك الخاصة.',
    moduleLabel: 'الواجهة',
    languageLabel: 'اللغة',
    themeLabel: 'المظهر',
    approvalLabel: 'الموافقة',
    transportLabel: 'الأدوات',
    attachmentsLabel: 'المرفقات',
    lightLabel: 'فاتح',
    darkLabel: 'داكن',
    browserToolsLabel: 'أدوات المتصفح',
    mcpServerLabel: 'خادم MCP',
    onLabel: 'مفعّل',
    offLabel: 'معطّل',
    catalogTitle: 'الإقامات المميزة',
    allRegions: 'الكل',
    perNight: '/ ليلة',
    upToGuests: (n) => `حتى ${n} ضيوف`,
    askAboutStay: 'اسأل الذكاء الاصطناعي',
    bookWithAi: 'احجز عبر المساعد',
    reservationsTitle: 'حجوزاتي',
    reservationsEmpty: 'لا توجد حجوزات بعد. اطلب من المساعد حجز إقامة ثم وافق على بطاقة التأكيد.',
    cancelViaAi: 'إلغاء عبر المساعد',
    statusConfirmed: 'مؤكد',
    statusCancelled: 'ملغى',
    sdkSettingsTitle: 'إعدادات SDK و MCP',
    siteKeyLabel: 'مفتاح موقع TensorPass',
    siteKeyPlaceholder: 'tpk_... (اختياري)',
    siteKeyApply: 'تطبيق',
    siteKeyHint: 'أضف مفتاح الموقع لتفعيل الإجابات المجانية وتسجيل الدخول عبر TensorPass.',
    discoveryLabel: 'بطاقة اكتشاف MCP',
    activeTransportLabel: 'وضع الاتصال النشط',
    moduleTitle: 'مساعد AtlasPass',
    moduleIntro: 'ابحث عن فيلا ساحلية أو منتجع هادئ أو اطلب تقدير الميزانية أو تأكيد الحجز.',
    modulePlaceholder: 'ابحث عن إقامة ساحلية في أفريقيا بأقل من 180 دولارًا لليلة…',
    system: 'أنت مساعد السفر الخاص بـ AtlasPass. استخدم دائمًا search_stays أو get_stay_details قبل اقتراح أي إقامة، و estimate_trip_budget لحساب التكلفة. لا تخترع أسعارًا أو معرفات حجوزات. اطلب المعلومات الناقصة قبل استدعاء reserve_stay. أجب باللغة العربية.',
    suggestions: [
      'ابحث عن إقامة ساحلية في أفريقيا بأقل من 180 دولارًا لليلة',
      'احسب ميزانية 4 ليالٍ في كيوتو لشخصين مع تذكرة طيران 650 دولارًا',
      'قارن بين مراكش ولشبونة لرحلة تصميم لمدة 3 ليالٍ',
    ],
    toolLabels: {
      search_stays: 'جارٍ البحث عن الإقامات…',
      get_stay_details: 'جارٍ قراءة تفاصيل الإقامة…',
      estimate_trip_budget: 'جارٍ حساب ميزانية الرحلة…',
      reserve_stay: 'جارٍ تحضير الحجز…',
      cancel_reservation: 'جارٍ إلغاء الحجز…',
    },
    approvalCardReserve: 'طلب تأكيد حجز',
    approvalCardCancel: 'طلب إلغاء حجز',
    nightsLabel: (n) => `${n} ليالٍ`,
    guestsLabel: (n) => `${n} ضيوف`,
    footerNote: 'يعمل بحساب الذكاء الاصطناعي الخاص بك — لا يحتفظ الموقع بأي مفاتيح API.',
  },
};
