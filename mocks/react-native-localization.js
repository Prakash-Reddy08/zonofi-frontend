// Mock for react-native-localization
class LocalizedStrings {
  constructor(props) {
    this._props = props;
    this._language = 'en'; // Default language

    // Set default strings
    if (props && props.en) {
      Object.assign(this, props.en);
    } else if (props) {
      // If no 'en' key, use the first available language
      const firstLanguage = Object.keys(props)[0];
      if (firstLanguage && props[firstLanguage]) {
        Object.assign(this, props[firstLanguage]);
      }
    }
  }

  setLanguage(language) {
    this._language = language;
    if (this._props && this._props[language]) {
      // Clear previous strings
      Object.keys(this).forEach((key) => {
        if (key.charAt(0) !== '_' && typeof this[key] === 'string') {
          delete this[key];
        }
      });
      // Set new strings
      Object.assign(this, this._props[language]);
    }
  }

  getLanguage() {
    return this._language;
  }

  getInterfaceLanguage() {
    return this._language;
  }

  // Mock the customLanguageInterface function
  static customLanguageInterface() {
    return {
      language: 'en',
    };
  }
}

// Set the static property
LocalizedStrings.customLanguageInterface =
  LocalizedStrings.customLanguageInterface;

export default LocalizedStrings;
