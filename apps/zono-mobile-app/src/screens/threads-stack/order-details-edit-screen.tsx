import { FlashList } from '@shopify/flash-list/src';
import {
  OrderImportSourceEnum,
  getSelectedPrincipalAccount,
  useAppSelector,
  useGetOrderDetailsMutation,
  useGetTrackPODetailsMutation,
} from '@zonofi/seller-rtk-store';
import {
  OrderData,
  OrderDetailSummaryCard,
  ProductEditCard,
  Strings,
  TopHeader,
  colors,
  extractDataFromOrder,
  extractDataFromPO,
  globalStyles,
} from '@zonofi/zono-app';
import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { ThreadsStackNavProps } from '../../navigation';

export const OrderDetailsEditScreen: React.FC<
  ThreadsStackNavProps<'OrderDetailsEditScreen'>
> = ({ navigation, route }) => {
  const [fetchOrder, orderResponse] = useGetOrderDetailsMutation();
  const [fetchPoFile, poFileResponse] = useGetTrackPODetailsMutation();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const getOrder = () => {
    if (route.params?.importSource === OrderImportSourceEnum.MANUAL) {
      fetchOrder({
        workspaceId: selectedPrincipal?.principalWorkspaceId,
        orderId: Number(route.params?.orderId),
        dispatchFilters: false,
        body: {
          includeInvoice: true,
          includeTax: true,
          includeCustomer: true,
          includePromotions: true,
          customerId: selectedPrincipal.inviteId,
        },
      });
    } else {
      fetchPoFile({
        workspaceId: selectedPrincipal?.principalWorkspaceId,
        body: {
          includeInvoice: true,
          includeTax: true,
          pofileId: String(route.params?.poFileId),
          sortBy: 'sequence',
          sortDirection: 'ASC',
        },
      });
    }
  };

  React.useEffect(() => {
    getOrder();
  }, []);

  const isLoading = React.useMemo(
    () => orderResponse.isLoading || poFileResponse.isLoading,
    []
  );

  const data: OrderData = React.useMemo(() => {
    if (route.params?.importSource === OrderImportSourceEnum.MANUAL) {
      return extractDataFromOrder(orderResponse.data);
    }

    return extractDataFromPO(poFileResponse.data);
  }, [orderResponse, poFileResponse]);

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].background },
      ]}
    >
      <TopHeader
        headerText={Strings.ORDER_DETAILS}
        subHeaderText={selectedPrincipal?.spaceName || ''}
        onGoBack={() => navigation.canGoBack && navigation.goBack()}
      />
      {isLoading ? (
        <ActivityIndicator size={'large'} />
      ) : (
        <OrderDetailSummaryCard data={data} />
      )}
      <Text
        style={[
          globalStyles.pH12,
          globalStyles.ttHovesDemiBold10,
          globalStyles.lineHeight18,
          globalStyles.letterSpaceOneAndtwoTenth,
          {
            color: colors['lightTheme'].primaryTextBlack,
          },
        ]}
      >
        {`${data?.lines?.length || 0} ${Strings.PRODUCTS_ORDERED}`}
      </Text>
      <View style={[globalStyles.flex1]}>
        <FlashList
          data={data?.lines || []}
          renderItem={({ item }) => {
            return <ProductEditCard data={item} />;
          }}
          ItemSeparatorComponent={() => <View style={globalStyles.mT12} />}
        />
      </View>
    </View>
  );
};
