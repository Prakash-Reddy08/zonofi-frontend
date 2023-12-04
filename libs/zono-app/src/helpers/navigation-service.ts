import { createNavigationContainerRef } from '@react-navigation/native';

export const navigationRef = createNavigationContainerRef();

export class NavigationService {
  static navigate(name: string, params?: object) {
    if (navigationRef.isReady()) {
      navigationRef.navigate(name, params);
    }
  }

  static goBack() {
    if (navigationRef.isReady()) {
      if (navigationRef.canGoBack()) {
        navigationRef.goBack();
      }
    }
  }
}
