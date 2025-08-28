import React, { useState } from 'react';
import { FlatList, View } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import {
  dispatch,
  useAppSelector,
  getCurrentChannel,
  updatedBuyerSelectedIds,
  AllContactsData,
  getBuyerSelectedIds,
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
  ScreenWrapper,
} from '@zonofi/zono-app';

export const CampaignCustomerScreen: React.FC<
  CampaignStackNavProps<'CampaignCustomerScreen'>
> = ({ navigation, route }) => {
  // Constants
  const { campaignId = '', isEdit = false } = route?.params ?? {};

  // Selectors and Hooks
  const channel = useAppSelector(getCurrentChannel);
  const { channelName } = channel || {};
  const subHeaderText = useGetHeaderText().subHeaderText;
  const customerSelectedIds = useAppSelector(getBuyerSelectedIds);

  // State
  const [isSearchBarVisible, setIsSearchBarVisible] = useState(false);

  // API Hooks
  const { customerList, loading, paginatedLoading, handleEndReached } =
    useAllPaginatedCustomerList(isEdit);

  // Handlers
  const onGoBack = () => navigation.goBack();
  const toggleSearchBar = () => setIsSearchBarVisible((prev) => !prev);

  const onContinuePress = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STACK, {
      screen: ZONOAPPROUTES.CAMPAIGN_REVIEW_VIA_TEMPLATE,
      params: { campaignId, isEdit },
    });
  };

  // Render Helpers
  const renderFooterButton = () => {
    const isMultiple = customerSelectedIds.length > 1;
    const text = `${getMetricValue(customerSelectedIds?.length)} ${
      isMultiple ? Strings.CUSTOMERS_SELECTED : Strings.CUSTOMER_SELECTED
    }`;

    return (
      <View style={[globalStyles.pB10]}>
        <NextActionButton
          rightActionText={Strings.NEXT}
          leftText={text}
          onNextActionPress={onContinuePress}
          disabled={customerSelectedIds.length === 0}
          touchableStyle={{
            backgroundColor:
              customerSelectedIds.length === 0
                ? colors['lightTheme'].dimGray
                : colors['lightTheme'].black,
          }}
        />
      </View>
    );
  };

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].cloudedPearl }]}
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

      <View style={[globalStyles.flex1]}>
        <View style={[globalStyles.mH16, globalStyles.mT14]}>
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
                  onCustomerPress={(item: AllContactsData) =>
                    dispatch(updatedBuyerSelectedIds({ id: item?.id }))
                  }
                  showSelection
                  needTopRadius
                />
              )}
              showsVerticalScrollIndicator={false}
              ListFooterComponent={
                paginatedLoading ? (
                  <ActivityIndicator
                    size={'small'}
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
      </View>

      {renderFooterButton()}
    </ScreenWrapper>
  );
};
