import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { LoginScreen, OtpScreen } from '../../screens';

const AuthRoutes: React.FC = () => {
  return (
    <React.Fragment>
      <Route path="/login" element={<LoginScreen />} />
      <Route path="/otp" element={<OtpScreen />} />
    </React.Fragment>
  );
};

export default AuthRoutes;
