export interface BrandingModel {
  primaryColor: string;
  homeScreenLogo: string;
  launcherLogo: string;
  headerBackground: string;
}

export interface ColorModel {
  senderTextColor: string;
  receiverTextColor: string;
  chatBackgroundColor: string;
  inputTextAreaBackgroundColor: string;
}

export interface ChatWidgetThemeModel {
  branding: BrandingModel;
  colors?: ColorModel;
}
