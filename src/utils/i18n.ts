export type AppLanguage = 'en' | 'ta' | 'hi';

export interface Translations {
  nav: {
    home: string;
    browse: string;
    simplify: string;
    categories: string;
    checklist: string;
    saved: string;
    settings: string;
    about: string;
    signIn: string;
    signOut: string;
  };
  home: {
    badge: string;
    title: string;
    subtitle: string;
    searchButton: string;
    featuredHeading: string;
    categoriesHeading: string;
    recentHeading: string;
    quickActionsHeading: string;
  };
  settings: {
    title: string;
    subtitle: string;
    savedLocallyTitle: string;
    savedLocallyDesc: string;
    languageHeading: string;
    fontSizeHeading: string;
    readabilityHeading: string;
    resetDefaults: string;
  };
}

export const TRANSLATIONS: Record<AppLanguage, Translations> = {
  en: {
    nav: {
      home: 'Home',
      browse: 'Browse Notices',
      simplify: 'Simplify Notice',
      categories: 'Categories',
      checklist: 'My Checklist',
      saved: 'Saved',
      settings: 'Settings',
      about: 'About',
      signIn: 'Sign In',
      signOut: 'Sign Out',
    },
    home: {
      badge: 'Plainora Digital Civic Guide',
      title: 'Welcome to Plainora. Public notices, made simple.',
      subtitle:
        'Search Indian government notices, understand requirements in plain language, and track your next steps with interactive checklists.',
      searchButton: 'Search Notices',
      featuredHeading: 'Featured & Urgent Notices',
      categoriesHeading: 'Browse by Category',
      recentHeading: 'Recent Notices',
      quickActionsHeading: 'Quick Actions',
    },
    settings: {
      title: 'Accessibility & Display Settings',
      subtitle:
        'Customize how Plainora looks and reads. Preferences save automatically on this device—no account required.',
      savedLocallyTitle: 'Saved Locally',
      savedLocallyDesc:
        "All settings are stored only in your browser's local storage and applied immediately across every page.",
      languageHeading: 'Language Preference',
      fontSizeHeading: 'Font Size',
      readabilityHeading: 'Readability & Contrast',
      resetDefaults: 'Reset Defaults',
    },
  },
  ta: {
    nav: {
      home: 'முகப்பு',
      browse: 'அறிவிப்புகள்',
      simplify: 'எளிதாக்கு',
      categories: 'வகைகள்',
      checklist: 'பட்டியல்',
      saved: 'சேமித்தவை',
      settings: 'அமைப்புகள்',
      about: 'எங்களைப் பற்றி',
      signIn: 'உள்நுழைக',
      signOut: 'வெளியேறு',
    },
    home: {
      badge: 'பிளெயினோரா டிஜிட்டல் குடிமை வழிகாட்டி',
      title: 'பிளெயினோராவிற்கு வரவேற்கிறோம். அரசு அறிவிப்புகள், எளிமையாக.',
      subtitle:
        'அரசு அறிவிப்புகளைத் தேடுங்கள், எளிய மொழியில் விவரங்களைப் புரிந்துகொள்ளுங்கள், உங்கள் அடுத்த படிகளைப் பட்டியலிட்டுக் கண்காணியுங்கள்.',
      searchButton: 'தேடுக',
      featuredHeading: 'முக்கிய மற்றும் அவசர அறிவிப்புகள்',
      categoriesHeading: 'வகையின் அடிப்படையில் காண்க',
      recentHeading: 'சமீபத்திய அறிவிப்புகள்',
      quickActionsHeading: 'விரைவுச் செயல்கள்',
    },
    settings: {
      title: 'அணுகல் மற்றும் திரை அமைப்புகள்',
      subtitle:
        'பிளெயினோரா தோற்றத்தையும் எழுத்து அளவையும் மாற்றுங்கள். அமைப்புகள் இந்த சாதனத்தில் தானாகவே சேமிக்கப்படும்.',
      savedLocallyTitle: 'சாதனத்தில் சேமிக்கப்பட்டது',
      savedLocallyDesc:
        'அனைத்து அமைப்புகளும் உங்கள் உலாவியில் மட்டுமே சேமிக்கப்பட்டு உடனடியாகப் பயன்படுத்தப்படும்.',
      languageHeading: 'மொழித் தேர்வு',
      fontSizeHeading: 'எழுத்து அளவு',
      readabilityHeading: 'வாசிப்பு எளிமை மற்றும் மாறுபாடு',
      resetDefaults: 'இயல்புநிலைக்கு மாற்று',
    },
  },
  hi: {
    nav: {
      home: 'होम',
      browse: 'सूचनाएं देखें',
      simplify: 'सरल करें',
      categories: 'श्रेणियां',
      checklist: 'मेरी सूची',
      saved: 'सहेजे गए',
      settings: 'सेटिंग्स',
      about: 'हमारे बारे में',
      signIn: 'साइन इन',
      signOut: 'साइन आउट',
    },
    home: {
      badge: 'प्लेनोरा डिजिटल नागरिक गाइड',
      title: 'प्लेनोरा में आपका स्वागत है। सरकारी सूचनाएं, अब सरल भाषा में।',
      subtitle:
        'भारतीय सरकारी सूचनाएं खोजें, आसान भाषा में जानकारी समझें, और चेकलिस्ट के साथ अपने अगले कदम ट्रैक करें।',
      searchButton: 'खोजें',
      featuredHeading: 'प्रमुख और ज़रूरी सूचनाएं',
      categoriesHeading: 'श्रेणी के अनुसार देखें',
      recentHeading: 'हाल की सूचनाएं',
      quickActionsHeading: 'त्वरित कार्य',
    },
    settings: {
      title: 'पहुंच और डिस्प्ले सेटिंग्स',
      subtitle:
        'प्लेनोरा के दिखने और पढ़ने का तरीका बदलें। आपकी प्राथमिकताएं इस डिवाइस पर अपने आप सहेजी जाती हैं।',
      savedLocallyTitle: 'लोकली सहेजा गया',
      savedLocallyDesc:
        'सभी सेटिंग्स केवल आपके ब्राउज़र में सहेजी जाती हैं और तुरंत हर पेज पर लागू होती हैं।',
      languageHeading: 'भाषा चुनें',
      fontSizeHeading: 'फ़ॉन्ट आकार',
      readabilityHeading: 'पठनीयता और कॉन्ट्रास्ट',
      resetDefaults: 'डिफ़ॉल्ट रीसेट करें',
    },
  },
};
