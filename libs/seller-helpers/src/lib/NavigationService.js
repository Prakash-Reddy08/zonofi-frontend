// For Navigating without the navigation prop
import { CommonActions } from '@react-navigation/native';

let _navigator, _linkTo;

function setTopLevelNavigator(navigatorRef) {
  console.log('in set top', navigatorRef);
  if (navigatorRef) {
    _navigator = navigatorRef;
  }
  console.log('in set top1', _navigator);
}

function setUpLinkTo(linkTo) {
  console.log('in set top', linkTo);
  if (linkTo) {
    _linkTo = linkTo;
  }
  console.log('in setup linkTo', _linkTo);
}

function getCurrentRoute() {
  console.log('in getCR', _navigator);
  if (_navigator) {
    return _navigator?.current?.getCurrentRoute();
  }
  return { name: '' };
}

function navigate(routeName, params) {
  if (_navigator) {
    _navigator.current.navigate(routeName, params);
    // _navigator.dispatch(
    //   CommonActions.navigate({
    //     routeName,
    //     params,
    //   }),
    // );
  }
}

function navigateToPath(path) {
  if (_linkTo) {
    _linkTo(path);
  }
}

const Logout = async () => {
  // const navigation = useNavigation();
  console.log('Logout', _navigator);
  _navigator.current.dispatch(
    CommonActions.reset({
      index: 1,
      routes: [{ name: 'AuthStack' }],
    }),
  );
};

// add other navigation functions that you need and export them

export default {
  navigate,
  navigateToPath,
  setTopLevelNavigator,
  setUpLinkTo,
  getCurrentRoute,
  Logout,
};
