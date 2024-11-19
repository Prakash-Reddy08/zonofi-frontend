import React from 'react';
import { useAppSelector, WEBROUTES } from '@zonofi/zono-money-helpers';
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
  InviteLoadingScreen,
  OrderDetailsScreen,
  ViewInvoiceScreen,
  ReviewInvoicesScreen,
  CatalogueScreen,
  FacebookScreen,
  OrderSuccessfull,
  CampaignCartScreen,
  Opps,
} from '../../screens';

import {
  getIsAuthenticated,
  isGuestAuthenticated,
  store,
} from '@zonofi/zono-money-store';

export const AppNavigator = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<ErrorScreen />} />
        <Route path={'/campaign/lp'} element={<FacebookScreen />}>
          <Route path=":id" element={<FacebookScreen />} />
        </Route>
        <Route
          path={WEBROUTES.ORDER_SUCCESSFULL}
          element={<OrderSuccessfull />}
        />
        <Route path={WEBROUTES.OPPS} element={<Opps />} />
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
          element={<InviteLoadingScreen />}
        >
          <Route path=":inviteId" element={<InviteLoadingScreen />} />
        </Route>
        {/* <Route path={'/'} element={<LoginScreen />} /> */}
        <Route element={<RequireGuestAuth />}>
          {/* <Route path={WEBROUTES.HOME_SCREEN} element={<HomeScreen />} /> */}
          <Route path={WEBROUTES.VENDOR_SCREEN} element={<VendorScreen />} />
          <Route
            path={WEBROUTES.INVOICE_SCREEN}
            element={<ViewInvoiceScreen />}
          >
            <Route path=":invoiceId" element={<ViewInvoiceScreen />} />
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
          <Route path={WEBROUTES.ORDER} element={<OrderDetailsScreen />}>
            <Route path=":orderId" element={<OrderDetailsScreen />} />
          </Route>
          <Route
            path={WEBROUTES.REVIEW_INVOICES}
            element={<ReviewInvoicesScreen />}
          />
          <Route path={WEBROUTES.CAMPAIGN} element={<CatalogueScreen />}>
            <Route path=":campaignId" element={<CatalogueScreen />} />
          </Route>
          <Route path={WEBROUTES.PRICELIST} element={<CatalogueScreen />}>
            <Route path=":pricelistId" element={<CatalogueScreen />} />
          </Route>
          <Route path={WEBROUTES.CATALOGUE} element={<CatalogueScreen />} />
          {/* <Route
            path={WEBROUTES.CAMPAIGN_CART}
            element={<CampaignCartScreen />}
          /> */}
          <Route
            path={WEBROUTES.ORDER_SUCCESSFULL}
            element={<OrderSuccessfull />}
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
const RequireGuestAuth = () => {
  const isAuthenticated = useAppSelector(isGuestAuthenticated);
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to={WEBROUTES.ERROR_SCREEN} state={{ from: location }} />;
  }

  return <Outlet />;
};
