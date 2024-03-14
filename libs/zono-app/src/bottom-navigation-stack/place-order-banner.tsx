import React, { useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { colors, globalStyles } from '../styles';
import { Image, Text, View } from 'react-native';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../constants';
import { AppliedFilters, GradientButton } from '../common';
import { PNGS, SVGS } from '../assets';
import {
  ListInputItemOptions,
  getAppliedFilters,
  getLatestOrder,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  store,
  useAppSelector,
  useGetProductsListMutation,
  useListOrdersMutation,
} from '@zonofi/seller-rtk-store';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import UltimateConfig from 'react-native-ultimate-config';
import { AppName } from '../types';
import moment from 'moment';
import { getSelectedFilterIds } from '../helpers';

interface PlaceOrderBannerProps {
  navigateToProducts: () => void;
}
const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

export const PlaceOrderBanner: React.FC<PlaceOrderBannerProps> = ({
  navigateToProducts,
}) => {
  const latestOrder = useAppSelector(getLatestOrder);
  const [fetchOrders, ordersResponse] = useListOrdersMutation();
  const [fetchProducts, fetchProductsResponse] = useGetProductsListMutation();
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const workspaceId = useAppSelector(getWorkspaceId);
  const appliedFilters = useAppSelector(getAppliedFilters);

  const headDivisionIds = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.headDivisions
  );
  const cfaIds = getSelectedFilterIds(appliedFilters, ListInputItemOptions.cfa);
  const status = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.orderStatus
  );

  const [dateRange, setDateRange] = useState<{
    startDate: string;
    endDate: string;
  }>({
    startDate: moment().subtract(30, 'days').toString(),
    endDate: moment().endOf('day').toString(),
  });

  React.useEffect(() => {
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
        startDate: moment(dateRange?.startDate?.toString()).format().toString(),
        endDate: moment(dateRange?.endDate?.toString()).format().toString(),
        filterModel: { cfaIds, headDivisionIds, status },
      },
    });
  }, [selectedPrincipal]);

  React.useEffect(() => {
    console.log(fetchProductsResponse, 'PROCUTS');
  }, [fetchProductsResponse, ordersResponse]);

  return (
    <ShimmerPlaceholder
      visible={!fetchProductsResponse.isLoading}
      height={ACTUAL_HEIGHT * 0.15}
      width={ACTUAL_WIDTH * 0.95}
      style={[
        {
          borderRadius: 10,
        },
        UltimateConfig.APP === AppName.ZONO_DIGITAL &&
          globalStyles.shadowGrey90Effect,
      ]}
      shimmerStyle={{ marginVertical: 10, marginLeft: 10 }}
      shimmerColors={[
        colors.lightTheme.grey25Opacity,
        colors.lightTheme.grey50Opacity,
        colors.lightTheme.grey25Opacity,
      ]}
    >
      {fetchProductsResponse?.data?.products.length > 0 &&
        ordersResponse?.data?.order?.length < 1 && (
          <LinearGradient
            colors={Object.values(colors['lightTheme'].pinkPeachGradient)}
            style={[
              globalStyles.pH20,
              globalStyles.pV10,
              globalStyles.flexRowAlCenterJcSpaceBetn,
              globalStyles.borderRd10,
              globalStyles.mT12,
              globalStyles.mB4,
              globalStyles.mH10,
            ]}
          >
            <View style={[globalStyles.flexColJcSpaceBetn]}>
              <Text
                style={[
                  globalStyles.poppinSemiBold16,
                  { color: colors['lightTheme'].textPrimary },
                ]}
              >
                {Strings.PLACE_FIRST_ODR}
              </Text>
              <GradientButton
                text={Strings.BROWSE_PRODUCTS}
                onPress={navigateToProducts}
                gradientColor={
                  UltimateConfig.APP === AppName.PHARMCONNECT
                    ? undefined
                    : Object.values(colors['lightTheme'].secondaryGradient)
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
                  globalStyles.poppinMedium10,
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
        )}
    </ShimmerPlaceholder>
  );
};
