import {
  colors,
  getMimeTypeFromExt,
  globalStyles,
  SellerActionStackNavProps,
  TopHeader,
  ZONOAPPROUTES,
  DispatchCard,
  DispatchTransportCard,
  DispactchDocumentCard,
} from '@zonofi/zono-app';
import { ScrollView, View } from 'react-native';
import {
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useLazyGetDispatchNoteDetailsQuery,
} from '@zonofi/seller-rtk-store';
import React from 'react';

export const DispatchDetailsScreen: React.FC<
  SellerActionStackNavProps<'DispatchDetailsScreen'>
> = ({ navigation, route }) => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const dispatchId = route.params?.id;
  const workspaceId = useAppSelector(getWorkspaceId);
  const userData = useAppSelector(getUserData);
  const [fetchDispatchDetails, dispatchDetailsRes] =
    useLazyGetDispatchNoteDetailsQuery();

  React.useEffect(() => {
    fetchDispatchDetails({
      dispatchId,
      workspaceId,
    });
  }, []);

  const dispatchDetailsInfo = React.useMemo(
    () => ({
      numOfBoxes: dispatchDetailsRes.data?.numOfBoxes,
      totalWeightINKg: dispatchDetailsRes.data?.totalWeightINKg,
      status: dispatchDetailsRes.data?.status,
      destination: `${dispatchDetailsRes.data?.destinationAddress || ''}, ${
        dispatchDetailsRes.data?.destinationCity || ''
      } ${dispatchDetailsRes.data?.destinationZipCode || ''}`,
      termsOfDelivery: dispatchDetailsRes.data?.termsOfDelivery,
      invoiceInfo: {
        id: dispatchDetailsRes.data?.invoice?.id || '',
        refInvoiceNumber: dispatchDetailsRes.data?.invoice?.docNumber || '',
        onPress: () => {
          // @ts-ignore
          navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
            screen: ZONOAPPROUTES.INVOICE_DETAILS_SCREEN,
            params: {
              id: dispatchDetailsRes.data?.invoice?.id || '',
            },
          });
        },
      },
      orderInfo: {
        id: dispatchDetailsRes.data?.orderIds?.[0] || '',
        refOrderNumber: '',
        onPress: () => {
          // @ts-ignore
          navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
            screen: ZONOAPPROUTES.INVOICE_DETAILS_SCREEN,
            params: {
              id: dispatchDetailsRes.data?.invoice?.id || '',
            },
          });
        },
      },
      dispatchDate: dispatchDetailsRes.data?.dispatchDate,
      dispatchBy: `Dispatch by ${userData?.firstName || 'N/A'}`,
      dispatchDocNumber: dispatchDetailsRes?.data?.dispatchDocNumber,
    }),
    [dispatchDetailsRes]
  );

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].background },
      ]}
    >
      <TopHeader
        headerText="Dispatch Note"
        subHeaderText={selectedPrincipal?.customerName || 'N/A'}
        onCrossPress={() => {
          navigation.canGoBack() && navigation.goBack();
        }}
        showBorderBottom
      />
      <ScrollView
        style={[globalStyles.p16, globalStyles.mV20]}
        contentContainerStyle={[globalStyles.gap16]}
      >
        <DispatchCard {...dispatchDetailsInfo} />
        <DispatchTransportCard data={dispatchDetailsRes.data} />
        {!!dispatchDetailsRes.data?.docs.length && (
          <DispactchDocumentCard
            documents={
              dispatchDetailsRes.data?.docs?.map((item, index) => ({
                id: index,
                path: item?.url,
                type: getMimeTypeFromExt(
                  item?.url?.split('?')[0].split('.').at(-1)
                ),
                name:
                  item?.url?.split('?')[0].split('/').at(-1).split('.')[0] ||
                  'N/A',
              })) || []
            }
          />
        )}
      </ScrollView>
    </View>
  );
};
