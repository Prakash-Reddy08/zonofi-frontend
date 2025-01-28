import React, { useState } from 'react';
import { ActivityIndicator, FlatList, View } from 'react-native';
import {
  dispatch,
  useAppSelector,
  getCurrentChannel,
  getBuyerSelectedIds,
  updatedBuyerSelectedIds,
} from '@zonofi/seller-rtk-store';
import {
  SVGS,
  colors,
  Strings,
  globalStyles,
  ZONOAPPROUTES,
  EmptyStateView,
  getMetricValue,
  HeaderWithSteps,
  useGetHeaderText,
  CustomerItemView,
  NextActionButton,
  CampaignStackNavProps,
  CampaignCustomerLoader,
  useAllPaginatedCustomerList,
} from '@zonofi/zono-app';
import { startCase } from 'lodash';

export const CampaignCustomerScreen: React.FC<
  CampaignStackNavProps<'CampaignCustomerScreen'>
> = ({ navigation, route }) => {
  // const { campaignId = '', isEdit = false } = route?.params ?? {};

  const channel = useAppSelector(getCurrentChannel);
  const { channelName } = channel || {};
  const allSelectedCustomerIds = useAppSelector(getBuyerSelectedIds) ?? [];
  const subHeaderText = useGetHeaderText().subHeaderText;

  const onGoBack = () => {
    navigation.goBack();
  };
  const [isSearchBarVisible, setIsSearchBarVisible] = useState(false);
  const { customerList, loading, paginatedLoading, handleEndReached } =
    useAllPaginatedCustomerList();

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
        {loading ? (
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
              paginatedLoading ? (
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
