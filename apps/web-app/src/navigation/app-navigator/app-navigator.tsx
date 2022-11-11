import React from 'react';
import { WEBROUTES } from '@zonofi/zono-money-helpers';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
  Outlet,
} from 'react-router-dom';
import {
  LoginScreen,
  OtpScreen,
  VendorScreen,
  PaymentScreen,
  CustomerInviteLoadingScreen,
  InvoiceScreen,
  PaymentSuccessScreen,
  OneTimePasswordLockScreen,
  AddBankDetailsScreen,
  AddBankUPISuccessScreen,
  HomeScreen,
  MobileNumberChangeScreen,
  ErrorScreen,
  DownloadReceiptScreen,
  OffersScreen,
  UpiVerificationTimerScreen,
  PaymentOptionsScreen,
  UpiQRCodeScreen,
} from '../../screens';
import {
  getIsAuthenticated,
  isGuestAuthenticated,
  store,
  useAppSelector,
} from '@zonofi/zono-money-store';

export const AppNavigator = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<ErrorScreen />} />
        {/* <Route path="/" element={<VendorScreen />} /> */}
        <Route
          path={WEBROUTES.MOBILE_NUMBER_CHANGE}
          element={<MobileNumberChangeScreen />}
        />
        <Route path={WEBROUTES.LOGIN_SCREEN} element={<LoginScreen />}>
          <Route path=":mobileNumber" element={<LoginScreen />} />
        </Route>
        <Route path={WEBROUTES.OTP_SCREEN} element={<OtpScreen />}>
          <Route path=":mobileNumber" element={<OtpScreen />} />
        </Route>
        <Route
          path={WEBROUTES.OTP_LOCK_SCREEN}
          element={<OneTimePasswordLockScreen />}
        />
        <Route
          path={WEBROUTES.CUSTOMER_INVITE_LOADING_SCREEN}
          element={<CustomerInviteLoadingScreen />}
        >
          <Route path=":inviteId" element={<CustomerInviteLoadingScreen />} />
        </Route>
        {/* <Route path={'/'} element={<LoginScreen />} /> */}
        <Route element={<RequireGuestAuth />}>
          {/* <Route path={WEBROUTES.HOME_SCREEN} element={<HomeScreen />} /> */}
          <Route path={WEBROUTES.VENDOR_SCREEN} element={<VendorScreen />} />
          <Route path={WEBROUTES.INVOICE_SCREEN} element={<InvoiceScreen />}>
            <Route path=":invoiceId" element={<InvoiceScreen />} />
          </Route>
          <Route
            path={WEBROUTES.UPI_VERIFICATION_TIMER_SCREEN}
            element={<UpiVerificationTimerScreen />}
          />
          <Route
            path={WEBROUTES.UPI_QR_CODE_SCREEN}
            element={<UpiQRCodeScreen />}
          />
          <Route
            path={WEBROUTES.UPI_PAYMENT_OPTIONS_SCREEN}
            element={<PaymentOptionsScreen />}
          />
          <Route
            path={WEBROUTES.ADD_BANK_DETAILS_SCREEN}
            element={<AddBankDetailsScreen />}
          />
          <Route path={WEBROUTES.PAYMENT_SCREEN} element={<PaymentScreen />} />
          <Route
            path={WEBROUTES.PAYMENT_RESPONE_SCREEN}
            element={<PaymentSuccessScreen />}
          />
          <Route
            path={WEBROUTES.ADD_BANK_DETAILS_RESPONSE_SCREEN}
            element={<AddBankUPISuccessScreen />}
          />
          <Route path={WEBROUTES.OFFERS} element={<OffersScreen />} />
          <Route
            path={WEBROUTES.DOWNLOAD_RECEIPT}
            element={<DownloadReceiptScreen />}
          >
            <Route path=":paymentId" element={<DownloadReceiptScreen />} />
          </Route>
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
const RequireGuestAuth = () => {
  const isAuthenticated = useAppSelector(isGuestAuthenticated);
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to={WEBROUTES.ERROR_SCREEN} state={{ from: location }} />;
  }

  return <Outlet />;
};
