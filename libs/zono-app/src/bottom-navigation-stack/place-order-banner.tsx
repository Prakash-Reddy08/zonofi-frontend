import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { colors, globalStyles } from '../styles';
import { TouchableOpacity, View } from 'react-native';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../constants';
import { GradientButton, Text } from '../common';
import { SVGS } from '../assets';
import {
  getSelectedPrincipalAccount,
  getWorkspaceId,
  store,
  useAppSelector,
  useGetProductsListMutation,
  useListOrdersMutation,
  useGetLoggedInUserType,
  MobileSiftScreen,
  getMobileAppliedFilterByScreen,
  ListFilterKeys,
} from '@zonofi/seller-rtk-store';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { InviteUserType } from '../types';
import moment from 'moment';
import { useFocusEffect } from '@react-navigation/native';
import { getSelectedFilterIds } from '../smart-filter';
import { Strings } from '../locales';

interface PlaceOrderBannerProps {
  navigateToProducts: () => void;
}
const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

export const PlaceOrderBanner: React.FC<PlaceOrderBannerProps> = ({
  navigateToProducts,
}) => {
  const [fetchOrders, ordersResponse] = useListOrdersMutation();
  const [fetchProducts, fetchProductsResponse] = useGetProductsListMutation();
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const workspaceId = useAppSelector(getWorkspaceId);
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.ORDERS)
  );

  const loggedInUserType = useGetLoggedInUserType();
  const isNotDistributor = loggedInUserType !== InviteUserType.DISTRIBUTOR;

  const cfaIds = getSelectedFilterIds(appliedFilters, ListFilterKeys.Cfa);
  const status = getSelectedFilterIds(
    appliedFilters,
    ListFilterKeys.OrderStatus
  );

  const dateRange: { startDate: string; endDate: string } = {
    startDate: moment().subtract(30, 'days').toString(),
    endDate: moment().endOf('day').toString(),
  };

  const messsage = React.useMemo(
    () =>
      isNotDistributor
        ? Strings.SALES_PLACE_FIRST_ODR
        : Strings.PLACE_FIRST_ODR,
    [isNotDistributor]
  );

  useFocusEffect(
    React.useCallback(() => {
      fetchProducts({
        workspaceId: selectedPrincipal.principalWorkspaceId || '',
        params: {
          pageNo: 1,
          pageSize: 20,
          customerId: selectedPrincipal.inviteId || '',
        },
        body: {
          searchKey: '',
          includeFacets: true,
          includeDivisions: true,
          includeCfas: true,
        },
        dispatchFilter: false,
      });
      fetchOrders({
        params: {
          customerWorkspaceId: selectedPrincipal.workspaceId,
          workspaceId: selectedPrincipal.principalWorkspaceId || workspaceId,
        },
        body: {
          workspaceId: selectedPrincipal.principalWorkspaceId,
          customerId: selectedPrincipal.inviteId,
          pageNo: 1,
          pageSize: 20,
          skip: 1,
          sortBy: '',
          sortDirection: 'ASC',
          includeSummary: true,
          includeInvoice: true,
          includeProductInfo: true,
          includeCFA: true,
          includeDivision: true,
          includeStatus: true,
          startDate: moment(dateRange?.startDate?.toString())
            .format()
            .toString(),
          endDate: moment(dateRange?.endDate?.toString()).format().toString(),
          filterModel: { cfaIds, status },
        },
      });
    }, [selectedPrincipal, workspaceId])
  );

  return (
    <ShimmerPlaceholder
      visible={!fetchProductsResponse.isLoading}
      height={ACTUAL_HEIGHT * 0.15}
      width={ACTUAL_WIDTH * 0.95}
      style={[
        {
          borderRadius: 10,
        },
        globalStyles.shadowGrey90Effect,
      ]}
      shimmerStyle={{ marginVertical: 16, marginLeft: 10 }}
      shimmerColors={[
        colors.lightTheme.grey25Opacity,
        colors.lightTheme.grey50Opacity,
        colors.lightTheme.grey25Opacity,
      ]}
    >
      {fetchProductsResponse?.data?.products &&
        fetchProductsResponse?.data?.products?.length > 0 &&
        ordersResponse?.data?.order &&
        ordersResponse?.data?.order?.length < 1 && (
          <TouchableOpacity
            style={[globalStyles.mT16, globalStyles.mH10]}
            onPress={navigateToProducts}
          >
            <LinearGradient
              colors={Object.values(colors['lightTheme'].pinkPeachGradient)}
              style={[
                globalStyles.pH20,
                globalStyles.pV10,
                globalStyles.flexRowAlCenterJcSpaceBetn,
                globalStyles.borderRd10,
              ]}
            >
              <View style={[globalStyles.flexColJcSpaceBetn, { flex: 0.9 }]}>
                <Text
                  style={[
                    globalStyles.ttHovesMedium16,
                    { color: colors['lightTheme'].textPrimary },
                  ]}
                >
                  {messsage}
                </Text>
                <GradientButton
                  text={
                    isNotDistributor
                      ? Strings.PLACE_ORDER_NOW
                      : Strings.BROWSE_PRODUCTS
                  }
                  onPress={navigateToProducts}
                  gradientColor={Object.values([
                    colors['lightTheme'].button.primary,
                    colors['lightTheme'].button.primary,
                  ])}
                  containerStyle={[
                    globalStyles.borderRd50,
                    globalStyles.pV6,
                    globalStyles.pH12,
                    globalStyles.mT16,
                    globalStyles.alignSelfFlexStart,
                  ]}
                  textStyle={[
                    globalStyles.ttHovesDemiBold12,
                    globalStyles.pT3,
                    {
                      color: colors['lightTheme'].textTertiary,
                    },
                  ]}
                />
              </View>
              <View style={[globalStyles.mH30]}>
                <SVGS.HomeCart />
              </View>
            </LinearGradient>
          </TouchableOpacity>
        )}
    </ShimmerPlaceholder>
  );
};
