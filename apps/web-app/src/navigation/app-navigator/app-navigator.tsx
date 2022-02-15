import { WEBROUTES } from '@zonofi/helpers';
import React from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
  Outlet,
} from 'react-router-dom';
import { LoginScreen, OtpScreen } from '../../screens';
import { getIsAuthenticated, store } from '@zonofi/store';
import { Text, View } from 'react-native';
import { VendorScreen } from '../../screens/auth-stack/vendor-screen/vendor-screen';

export const AppNavigator = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={WEBROUTES.LOGIN_SCREEN} element={<LoginScreen />} />
        <Route path={WEBROUTES.VENDOR_SCREEN} element={<VendorScreen />} />
        {/* <Route path={WEBROUTES.VENDOR_SCREEN} element={<VendorScreen />}>
          <Route path=":id" element={<VendorScreen />} />
        </Route> */}
        <Route path={WEBROUTES.OTP_SCREEN} element={<OtpScreen />}>
          <Route path=":mobileNumber" element={<OtpScreen />} />
        </Route>
        <Route element={<RequireAuth />}>
          <Route
            path={'/'}
            element={
              <View>
                <Text>YAY</Text>
              </View>
            }
          />
          <Route
            path={'/invoice'}
            element={
              <View>
                <Text>Invoice</Text>
              </View>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

const RequireAuth = () => {
  const isAuthenticated = getIsAuthenticated(store.getState());
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to={WEBROUTES.LOGIN_SCREEN} state={{ from: location }} />;
  }

  return <Outlet />;
};
