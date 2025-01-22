import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, FlatList, View } from 'react-native';
import {
  dispatch,
  getSearchKey,
  CustomerData,
  useAppSelector,
  getWorkspaceId,
  AllContactsData,
  getCurrentChannel,
  getBuyerSelectedIds,
  updatedBuyerSelectedIds,
  useLazyGetCustomerListQuery,
} from '@zonofi/seller-rtk-store';
import {
  SVGS,
  colors,
  Strings,
  globalStyles,
  usePagination,
  ZONOAPPROUTES,
  EmptyStateView,
  getMetricValue,
  HeaderWithSteps,
  useGetHeaderText,
  CustomerItemView,
  NextActionButton,
  CampaignStackNavProps,
  CampaignCustomerLoader,
} from '@zonofi/zono-app';
import { isEmpty, startCase } from 'lodash';
import { useIsFocused } from '@react-navigation/native';

export const CampaignCustomerScreen: React.FC<
  CampaignStackNavProps<'CampaignCustomerScreen'>
> = ({ navigation }) => {
  const channel = useAppSelector(getCurrentChannel);
  const { channelName } = channel || {};
  const endReachedRef = useRef(false);
  const allSelectedCustomerIds = useAppSelector(getBuyerSelectedIds) ?? [];
  const subHeaderText = useGetHeaderText().subHeaderText;
  const workspaceId = useAppSelector(getWorkspaceId) || '';
  const searchKey = useAppSelector(getSearchKey);
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
  const isFocus = useIsFocused();

  const onGoBack = () => {
    navigation.goBack();
  };

  const [fetchCustomers, fetchCustomersResponse] =
    useLazyGetCustomerListQuery();

  const [customerList, setCustomerList] = useState<AllContactsData[]>([]);
  const [lastPageNo, setLastPageNo] = useState<number | undefined>();
  const [isSearchBarVisible, setIsSearchBarVisible] = useState(false);

  useEffect(() => {
    fetchCustomers({
      workspaceId,
      pageNo,
      pageSize: 20,
      ...(isFocus && searchKey ? { searchKey } : {}),
    });
  }, [pageNo, searchKey, isFocus]);

  useEffect(() => {
    resetPageNo();
  }, [searchKey]);

  const transformCustomerData = (
    customers: CustomerData[]
  ): AllContactsData[] => {
    return customers.map((customer) => ({
      id: customer?.id,
      phone: customer?.phone || '',
      customerDetails: {
        name: customer?.name || '',
        companyName: customer?.companyName || '',
        telephone: customer?.phone || '',
        customerCode: customer?.distributorCode || '',
        email: customer?.email || '',
        status: customer?.status || '',
      },
    }));
  };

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
          return transformCustomerData(
            fetchCustomersResponse.data?.customers as CustomerData[]
          );
        } else {
          if (currentPageNo !== lastPageNo) {
            return [
              ...prevData,
              ...transformCustomerData(
                fetchCustomersResponse.data?.customers as CustomerData[]
              ),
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
    if (
      !endReachedRef.current &&
      !isEmpty(fetchCustomersResponse?.data?.customers)
    ) {
      nextPage();
    } else {
      endReachedRef.current = true;
    }
  };

  const onContinuePress = () => {
    navigation.navigate(ZONOAPPROUTES.CAMPAIGN_REVIEW_VIA_TEMPLATE);
  };

  const toggleSearchBar = () => {
    setIsSearchBarVisible((prev) => !prev);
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
        onSearchClick={!isSearchBarVisible && toggleSearchBar}
        onRemoveSearch={isSearchBarVisible && toggleSearchBar}
        showSearchBar={isSearchBarVisible}
        searchPlaceHolder={Strings.SEARCH_CUSTOMER}
        onCancelPress={toggleSearchBar}
        subHeaderText={
          channelName ? `${Strings.THREADS} / ${channelName}` : subHeaderText
        }
      />

      <View style={[globalStyles.mH16, globalStyles.mT14, globalStyles.flex1]}>
        {pageNo === 1 && config.loading ? (
          <CampaignCustomerLoader
            length={10}
            containerStyle={{ ...globalStyles.borderRdTop12 }}
          />
        ) : (
          <FlatList
            data={customerList}
            keyExtractor={(item) => item?.id?.toString()}
            renderItem={({ item, index }) => (
              <CustomerItemView
                item={item}
                index={index}
                datalength={customerList?.length}
                onCustomerPress={(id: string) =>
                  dispatch(updatedBuyerSelectedIds(id))
                }
                showSelection
                needTopRadius
              />
            )}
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
            keyboardShouldPersistTaps="handled"
          />
        )}
      </View>
      {allSelectedCustomerIds?.length > 0 && (
        <View style={[globalStyles.pB16]}>
          <NextActionButton
            rightActionText={Strings.CONTINUE}
            leftText={`${getMetricValue(
              allSelectedCustomerIds?.length
            )} ${startCase(Strings.SELELCTED)}`}
            onNextActionPress={onContinuePress}
            showLoader={false}
          />
        </View>
      )}
    </View>
  );
};
