import React from 'react';
import { View } from 'react-native';
import { useLocation } from 'react-router-dom';
import { ALL_ROUTES } from '@zonofi/shared';
import { MyAccount } from './MyAccount';
import { NotificationSettings } from '../Notifications';
import { PaymentSettings } from '../PaymentSettings';
import { GSTProfile } from '../GSTProfile/GSTProfile';
import PrivacyPolicy from './components/privacyPolicy';
import TermsAndConditions from './components/termsAndConditions';
import CancellationRefundPolicy from './components/cancellationRefundPolicy';
import ContactUs from './components/contactUs';

export const Settings: React.FC = () => {
  const path = useLocation();

  return (
    <View style={{ flexDirection: 'row', height: '100%' }}>
      {path?.pathname === ALL_ROUTES.FIRM_DETAILS.path && <MyAccount />}
      {path?.pathname === ALL_ROUTES.CREDENTIALS.path && <GSTProfile />}
      {path?.pathname === ALL_ROUTES.PRIVACYPOLICY_DETAILS.path && (
        <PrivacyPolicy />
      )}
      {path?.pathname === ALL_ROUTES.TERMSANDCONDITIONS_DETAILS.path && (
        <TermsAndConditions />
      )}
      {path?.pathname === ALL_ROUTES.CANCELLATION_REFUND_DETAILS.path && (
        <CancellationRefundPolicy />
      )}
      {path?.pathname === ALL_ROUTES.CONTACTUS_DETAILS.path && <ContactUs />}
      {path?.pathname === ALL_ROUTES.NOTIFICATIONS.path && (
        <NotificationSettings />
      )}
    </View>
  );
};

export default Settings;
