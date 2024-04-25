import {
  HeaderWithSub,
  InvoiceInfoCard,
  Strings,
  TopHeader,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { View } from 'react-native';
import { QuickLinksStackNavProps } from '../../navigation';
import React from 'react';
import {
  getSelectedPrincipalAccount,
  getWorkspaceId,
  store,
  useLazyGetInvoiceDetailsQuery,
} from '@zonofi/seller-rtk-store';

export const InvoiceDetailsScreen: React.FC<
  QuickLinksStackNavProps<'InvoiceDetailsScreen'>
> = ({ navigation, route }) => {
  const [fetchInvoiceDetails, invoiceDetailsRes] =
    useLazyGetInvoiceDetailsQuery();

  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const workspaceId = getWorkspaceId(store.getState());
  React.useEffect(() => {
    const invoiceId = route.params.id;
    if (invoiceId) {
      fetchInvoiceDetails({
        inviteId: invoiceId,
        workspaceId: selectedPrincipal.principalWorkspaceId || workspaceId,
      });
    }
  }, [route.params.id, selectedPrincipal, workspaceId, fetchInvoiceDetails]);

  return (
    <View>
      <TopHeader
        headerText={Strings.FIRM_DETAILS}
        onGoBack={() => navigation.goBack()}
      />
      {invoiceDetailsRes.isSuccess && (
        <View
          style={[
            globalStyles.borderRd16,
            globalStyles.m16,

            {
              backgroundColor: colors['lightTheme'].white,
            },
          ]}
        >
          <InvoiceInfoCard item={invoiceDetailsRes.data} />
          <HeaderWithSub
            containerStyle={[
              globalStyles.pH16,
              globalStyles.pB16,
              globalStyles.mTMinus30,
            ]}
            header={Strings.CO_NUMBER}
            sub={invoiceDetailsRes.data?.docNumber}
          />
        </View>
      )}
    </View>
  );
};
