import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, View } from 'react-native';
import {
  useAppSelector,
  getWorkspaceId,
  getCurrentChannel,
  useLazyGetCustomerListQuery,
} from '@zonofi/seller-rtk-store';
import {
  SVGS,
  colors,
  Strings,
  globalStyles,
  ACTUAL_WIDTH,
  ACTUAL_HEIGHT,
  usePagination,
  EmptyStateView,
  HeaderWithSteps,
  useGetHeaderText,
  CampaignStackNavProps,
} from '@zonofi/zono-app';
import { isEmpty } from 'lodash';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';

export const CampaignCustomerScreen: React.FC<
  CampaignStackNavProps<'CampaignCustomerScreen'>
> = ({ navigation }) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);

  const channel = useAppSelector(getCurrentChannel);
  const { channelName } = channel || {};
  // const selectedProductIds = useAppSelector(getSelectedIds);
  const subHeaderText = useGetHeaderText().subHeaderText;
  const workspaceId = useAppSelector(getWorkspaceId) || '';
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  const onGoBack = () => {
    navigation.goBack();
  };

  const [fetchCustomers, fetchCustomersResponse] =
    useLazyGetCustomerListQuery();

  const [customerList, setCustomerList] = useState<any[]>([]);
  const [lastPageNo, setLastPageNo] = useState<number | undefined>();

  useEffect(() => {
    fetchCustomers({
      workspaceId: workspaceId,
      pageNo: 1,
      pageSize: 20,
    });
  }, []);

  useEffect(() => {
    resetPageNo();
  }, []);

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      !fetchCustomersResponse.isFetching &&
      fetchCustomersResponse.data?.customers
    ) {
      const currentPageNo = fetchCustomersResponse.originalArgs?.pageNo;
      setCustomerList((prevData) => {
        if (currentPageNo === 1) {
          return fetchCustomersResponse.data?.customers ?? [];
        } else {
          if (currentPageNo !== lastPageNo) {
            return [
              ...prevData,
              ...(fetchCustomersResponse.data?.customers ?? []),
            ];
          } else {
            return prevData;
          }
        }
      });
      setLastPageNo(currentPageNo);
    }
  }, [fetchCustomersResponse, config, pageNo]);

  useEffect(() => {
    paginate(
      fetchCustomersResponse,
      fetchCustomersResponse?.data?.customers,
      () => {}
    );
  }, [fetchCustomersResponse]);

  const handleEndReached = () => {
    if (!isEmpty(fetchCustomersResponse?.data?.customers)) {
      nextPage();
    }
  };

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <HeaderWithSteps
        headerText={Strings.CREATE_CAMPAIGN}
        currentStep={4}
        onGoBack={onGoBack}
        subHeaderText={
          channelName ? `${Strings.THREADS} / ${channelName}` : subHeaderText
        }
      />

      <View style={[globalStyles.mH16, globalStyles.mT14, globalStyles.flex1]}>
        {pageNo === 1 && config.loading ? (
          Array(8)
            .fill(0)
            .map((_, index) => (
              <ShimmerView
                key={index}
                height={ACTUAL_HEIGHT * 0.1}
                width={ACTUAL_WIDTH * 0.92}
                visible={false}
                shimmerStyle={[globalStyles.borderRd8, globalStyles.mT10]}
              />
            ))
        ) : (
          <FlatList
            data={customerList}
            keyExtractor={(item) => item?.id?.toString()}
            renderItem={({ item, index }) => <></>}
            showsVerticalScrollIndicator={false}
            ListFooterComponent={
              config.paginatedLoading ? (
                <ActivityIndicator
                  size={'large'}
                  color={colors['lightTheme'].secondaryBlack}
                />
              ) : null
            }
            contentContainerStyle={[globalStyles.pB100]}
            ListEmptyComponent={() => (
              <EmptyStateView
                icon={<SVGS.NoProduct />}
                headerText={Strings.NO_CUSTOMERS_FOUND}
              />
            )}
            onEndReachedThreshold={0.2}
            onEndReached={handleEndReached}
          />
        )}
      </View>
    </View>
  );
};
