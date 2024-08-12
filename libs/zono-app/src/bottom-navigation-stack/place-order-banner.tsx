import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { colors, globalStyles } from '../styles';
import { TouchableOpacity, View } from 'react-native';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../constants';
import { GradientButton, Text } from '../common';
import { SVGS } from '../assets';
import {
  ListInputItemOptions,
  getAppliedFilters,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  store,
  useAppSelector,
  useGetProductsListMutation,
  useListOrdersMutation,
  getSelectedFilterIds,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import UltimateConfig from 'react-native-ultimate-config';
import { AppName, InviteUserType } from '../types';
import moment from 'moment';
import { useFocusEffect } from '@react-navigation/native';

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
  const appliedFilters = useAppSelector(getAppliedFilters);

  const loggedInUserType = useGetLoggedInUserType();
  const isNotDistributor = loggedInUserType !== InviteUserType.DISTRIBUTOR;

  const headDivisionIds = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.headDivision
  );
  const cfaIds = getSelectedFilterIds(appliedFilters, ListInputItemOptions.cfa);
  const status = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.orderStatus
  );

  const [dateRange, setDateRange] = React.useState<{
    startDate: string;
    endDate: string;
  }>({
    startDate: moment().subtract(30, 'days').toString(),
    endDate: moment().endOf('day').toString(),
  });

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
          // sortDirection: selectedSortField.direction,
          // sortBy: selectedSortField.field,
          // inventoryFilter: '',
          // stockFilter: '',
          // divisionIds: [],
          // cfaIds: [],
          // statusFilter: '',
          // collectionIds: [],
          // skuCode: '',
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
          filterModel: { cfaIds, headDivisionIds, status },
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
      {fetchProductsResponse?.data?.products.length > 0 &&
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
                  gradientColor={
                    UltimateConfig.APP === AppName.PHARMCONNECT
                      ? undefined
                      : Object.values([
                          colors['lightTheme'].button.primary,
                          colors['lightTheme'].button.primary,
                        ])
                  }
                  containerStyle={[
                    UltimateConfig.APP === AppName.PHARMCONNECT
                      ? globalStyles.borderRd4
                      : globalStyles.borderRd50,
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
