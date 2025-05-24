// Mock implementation for react-native-localization
class ReactNativeLocalization {
  constructor(translations) {
    this.translations = translations;
    this.language = 'en'; // Default to English
    
    // Create dynamic getters for each language key
    Object.keys(translations).forEach(key => {
      Object.defineProperty(this, key, {
        get: () => this.translations[this.language] || this.translations['en']
      });
    });
  }
  
  setLanguage(language) {
    this.language = language;
  }
  
  getLanguage() {
    return this.language;
  }
  
  getInterfaceLanguage() {
    return 'en';
  }
  
  formatString(initialStr, ...args) {
    let str = initialStr;
    args.forEach((arg, i) => {
      str = str.replace(`{${i}}`, arg);
    });
    return str;
  }
}

export default ReactNativeLocalization; 