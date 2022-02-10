import { WEBROUTES } from '@zonofi/helpers';
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LoginScreen, OtpScreen } from '../../screens';

export const AppNavigator = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={'/'} element={<LoginScreen />} />
        <Route path={WEBROUTES.LOGIN_SCREEN} element={<LoginScreen />} />
        <Route path={WEBROUTES.OTP_SCREEN} element={<OtpScreen />}>
            <Route path=':otp/:mobileNumber' element={<OtpScreen/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  );
};
