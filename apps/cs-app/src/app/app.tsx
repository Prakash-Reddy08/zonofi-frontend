import {
  addWorkspace,
  authenticate,
  dispatch,
  getIsAuthenticated,
  persistor,
  store,
  updateRefreshToken,
  updateToken,
} from '@zonofi/seller-rtk-store';
import {
  Unstable_Popup as BasePopup,
  PopupPlacement,
} from '@mui/base/Unstable_Popup';
import { Provider as ReduxProvider } from 'react-redux';
import './fonts.css';
import { useAppSelector, getUserId } from '@zonofi/seller-rtk-store';
import PubNub from 'pubnub';
import { PubNubProvider } from 'pubnub-react';
import { getConfigValue } from '@zonofi/common';
import { MobileWhatsappSimulator } from '@zonofi/simulator';
import './app.scss';
import React, { useEffect } from 'react';
import { PersistGate } from 'redux-persist/integration/react';
import { Button } from '@mui/material';

export default function App() {
  return (
    <ReduxProvider store={store}>
      <PersistGate loading={<div>Loading...</div>} persistor={persistor}>
        <Simulator />
      </PersistGate>
    </ReduxProvider>
  );
}

const Simulator = () => {
  const userId = useAppSelector(getUserId);

  const pubnub = new PubNub({
    publishKey: getConfigValue('PUBNUB_PUBLISH_KEY'),
    subscribeKey: getConfigValue('PUBNUB_SUBSCRIBE_KEY'),
    secretKey: getConfigValue('PUBNUB_SECRET_KEY'),
    userId: userId || 'unknown-web-user',
    suppressLeaveEvents: true,
    // logVerbosity: true,
  });

  const isAuthenticated = useAppSelector(getIsAuthenticated);

  useEffect(() => {
    if (!isAuthenticated) {
      dispatch(authenticate());
      dispatch(
        updateToken(
          'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiMTU4OWNlZGEtODFiOS00ZTNhLThhN2MtNGViOTY4ZDdlNTNmIiwid29ya3NwYWNlSWQiOiJhYmE5Yzc1MC1lYTM3LTRhMWYtOGQyNS0wMTRiMjIwOWI1MDUiLCJ3b3Jrc3BhY2VSb2xlcyI6WyJhZG0iXX0sImlhdCI6MTc1NzQwNzYyOSwiZXhwIjoxNzU3NDA4ODI5fQ._cHcURgBxMIrOFdFFjpJPriL3JJ1r8I4tHjV3pTs8aw'
        )
      );
      dispatch(
        updateRefreshToken(
          'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiMTU4OWNlZGEtODFiOS00ZTNhLThhN2MtNGViOTY4ZDdlNTNmIiwid29ya3NwYWNlSWQiOiJhYmE5Yzc1MC1lYTM3LTRhMWYtOGQyNS0wMTRiMjIwOWI1MDUiLCJ3b3Jrc3BhY2VSb2xlcyI6WyJhZG0iXX0sImlhdCI6MTc1NzM1Mjk1MywiZXhwIjoxNzU5NzcyMTUzfQ.MxycK0B4ozoV8fldk_ilZMcyQ1a9L-jBjyTLZFbs7tw'
        )
      );
      dispatch(
        addWorkspace([
          {
            id: 'aba9c750-ea37-4a1f-8d25-014b2209b505',
            teamOwnerInviteId: 'b6aeb6b9-652e-4795-95de-5db26ee26708',
            spaceName: 'Kalavathi Traders',
            code: 'KALA66985',
            location: null,
            address: {
              address1: '',
              address2: '',
              city: '',
              state: '',
              pincode: '',
            },
            userId: '1589ceda-81b9-4e3a-8a7c-4eb968d7e53f',
            profilePic:
              'https://zono-digital-qa-media.s3.ap-south-1.amazonaws.com/workspaces/aba9c750-ea37-4a1f-8d25-014b2209b505/customer/aba9c750-ea37-4a1f-8d25-014b2209b505/passport_photo/1/aba9c750-ea37-4a1f-8d25-014b2209b505.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA4CMSZ232E52EHPCW%2F20250908%2Fap-south-1%2Fs3%2Faws4_request&X-Amz-Date=20250908T173553Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEFkaCmFwLXNvdXRoLTEiRjBEAiA8NBzY0%2F9RkU90EwkGxM%2FSRY7dKXpaewTANBSuvsBoBAIgNcYXC6TiA5rDE7YT6lkzD%2F4lldlg%2BRb5Ltp%2ByXXEZQQq%2FwMIw%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAEGgw4Mjk3NzM0MzY2NjAiDNf5UQLlQ87gSsP29CrTA%2FO2jje9rEjiNlFn%2BvOLebzI%2Bc35FxF04GZMblzoWmhpcVzL4IfR%2FU8sZVXmEAaeBkel1%2FNjsZMrBNuBKvH1xAHPv4DtUkHB1MPgxWfBhpHrIhFbyLY%2Bob3zsoOCsLQpS42rl5%2Byjj0DvaKVwht3A6LRrF0AaTZXxRvwJxpOQKPWbqIY0EvYeGXWmX38%2FnLsK3Rxz%2BiYo91Mo5tbMPZLV%2FCyoJUodNwmiKyPwL1mPP%2FxqIAMg6%2B2jeOtyIEgfa6f150lpRJopni7cXKkQKmB6pgB3DbA2gj5JEPOKYYf9K8%2BRYP%2Ff8%2FqCz77sSlPVk9DH2Yg2L0S5pHzzoc1qehWsPb2iCMqVwq5E0%2BGvx3OTlNNnjmru%2FkV%2FyVo6tR%2FJmwSpNpv5HVLCSsHyHh%2BZOPJKO0DSLWg237FYRROrvFMbkeVq1wzQGzdLHJgrv4lLZ5pHG4IxtWbIBli0VxcoBG8nnaySvTf9qX%2Bae5GtfYsQ9bqzBoBMHy7rCF371vmmZx0TpH5T9077ZPfXcWPk6EpdJQIpZ5yr89yv7aDhTo%2FbMA8GLvMVrJwWJT1VyQ1DxOM6Mjuv20xOizw2qXgzfAgIRQKXkRU7MWycCC1JGdGyag9DppfMLej%2FMUGOqYB%2B4KbrVU7syPxc9r38fUZq95kiG10Aps4r6O1Hwm%2FEa0%2B0czb2cYMIDZRi2nngCMjnhfu9tX37YRNfQcpRoHFj9Vt%2BphZQJUuCVWblCYB5jecPXAZAxDnpEnUYPEg3Fpruz1qGtYMI24eQz6htqBL1unBvfiQIW22JHjBPCICojP5T04GHuFB%2BB4XhecV4UGu3%2BeMVS9BguG0mCNFK4IX9rFhPcISHQ%3D%3D&X-Amz-Signature=be1881c29d7f18aca970823b038157593b56ffbde425364156ff2415ec65c6e9&X-Amz-SignedHeaders=host',
            timeZone: 'Asia/Kolkata',
            isBuyer: null,
            isSeller: true,
            businessCategory: 'BRAND_OR_MANUFACTURER',
            industry: 'AGRICULTURE',
            defaultCurrencyCode: 'INR',
            isoLanguageCode: 'en',
            isoCountryCode: 'IN',
            businessDetails: {
              id: '7c7c82a2-76de-4384-a4e5-4994cb870506',
              companyName: 'Kalavathi Traders',
              referenceCode: null,
              companyEmail: 'kala1234@gmail.com',
              gstin: null,
              businessPAN: null,
              mobile: '0913030404040',
              physicalAddress: {
                city: 'hyderabad',
                state: 'TELANGANA',
                neighborhood: '',
                formatted: 'hyderabad',
                suburb: '',
                pinCode: '500060',
              },
              gstPortalUserName: null,
              gstPortalPassword: null,
              legalName: 'Kalavathi Traders',
              workspaceId: 'aba9c750-ea37-4a1f-8d25-014b2209b505',
              createdDate: '2025-05-19T08:15:58.000Z',
              updatedDate: '2025-09-04T09:00:08.000Z',
              isSandBox: false,
              isAutoInvoiceComm: true,
              communicationHierarchy: null,
              routeHierarchy: null,
              companyRefCode: 'KALA66985',
              accountStatus: 'IMP',
            },
            role: 'adm',
            isSelfService: true,
            isSellerTeamOwner: true,
            user: {
              firstName: 'Kalavathi Ch',
              lastName: null,
              mobile: '0913030404040',
              city: null,
              role: null,
              otp: '5639',
              emailOTP: '3683',
              profilePic: null,
              contentType: null,
              address: null,
              email: 'kala1234@gmail.com',
              isVerified: true,
              isProfileUpdate: false,
              token: null,
              refreshToken: null,
              integrationToken: null,
              subtitle: null,
              registeredOn: '2025-06-10T09:12:10.000Z',
              createdAt: '2025-05-19T08:15:09.000Z',
              updatedAt: '2025-09-08T17:35:53.000Z',
              id: '1589ceda-81b9-4e3a-8a7c-4eb968d7e53f',
              userType: null,
              isBotUser: false,
              autoPopulateOTP: false,
              isEmailVerified: true,
            },
            gstValidityEndDate: null,
            balance: '-6820.88',
            isActivePlan: true,
            whatsappConfigs: [
              {
                id: 'aba9c750-ea37-4a1f-8d25-014b2209b505_917893034036',
                workspaceId: 'aba9c750-ea37-4a1f-8d25-014b2209b505',
                createdDate: '2025-05-19T08:17:13.000Z',
                updatedDate: '2025-07-31T09:30:19.000Z',
                wabaId: '1172700227965601',
                whatsappPhoneNoId: null,
                whatsappPhoneNo: '917893034036',
                namespaceId: null,
                provider: 'redington',
                sid: null,
                active: false,
              },
              {
                id: 'd0e879c3-5779-429c-b0eb-2c16a8cd33a3',
                workspaceId: 'aba9c750-ea37-4a1f-8d25-014b2209b505',
                createdDate: '2025-07-02T10:09:23.000Z',
                updatedDate: '2025-08-21T05:12:59.000Z',
                wabaId: '761036429922325',
                whatsappPhoneNoId: null,
                whatsappPhoneNo: '919100227721',
                namespaceId: null,
                provider: 'redington',
                sid: null,
                active: true,
              },
              {
                id: 'f82d7cf5-e995-435b-bae9-289858639fb7',
                workspaceId: 'aba9c750-ea37-4a1f-8d25-014b2209b505',
                createdDate: '2025-08-21T12:57:36.000Z',
                updatedDate: '2025-08-25T05:57:21.000Z',
                wabaId: null,
                whatsappPhoneNoId: null,
                whatsappPhoneNo: null,
                namespaceId: null,
                provider: null,
                sid: null,
                active: true,
              },
            ],
          },
        ])
      );
    }
  }, [isAuthenticated]);
  const [anchor, setAnchor] = React.useState<HTMLElement | null>(null);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchor(anchor ? null : event.currentTarget);
  };

  return (
    <PubNubProvider client={pubnub}>
      <div className="app-container">
        <div
          style={{
            width: '100%',
            height: '100%',
          }}
        >
          <Button
            onClick={handleClick}
            ref={setAnchor}
            aria-describedby="placement-popper"
            style={{
              position: 'fixed',
              bottom: 20,
              right: 30,
            }}
          >
            Open Chat
          </Button>
          <BasePopup
            id="placement-popper"
            open={Boolean(anchor)}
            anchor={anchor}
            placement={'top-end'}
            offset={4}
          >
            <MobileWhatsappSimulator />
          </BasePopup>
        </div>
      </div>
    </PubNubProvider>
  );
};
