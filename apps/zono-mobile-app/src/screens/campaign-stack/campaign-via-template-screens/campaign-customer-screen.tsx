import React, { useRef, useState } from 'react';
import { ActivityIndicator, FlatList, View } from 'react-native';
import {
  dispatch,
  useAppSelector,
  getCurrentChannel,
  getBuyerSelectedIds,
  updatedBuyerSelectedIds,
  showToast,
  ErrorVariants,
  useRemoveCustomerFromCampaignMutation,
  getWorkspaceId,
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
  useCampaignCustomer,
  CampaignCustomerView,
  AddCampaignCustomerModal,
  useNewCreateCampaignApi,
} from '@zonofi/zono-app';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

export const CampaignCustomerScreen: React.FC<
  CampaignStackNavProps<'CampaignCustomerScreen'>
> = ({ navigation, route }) => {
  const { campaignId = '', isEdit = false } = route?.params ?? {};
  const addCustomerModalRef = useRef<BottomSheetModal>(null);
  const channel = useAppSelector(getCurrentChannel);
  const { channelName } = channel || {};
  const allSelectedCustomerIds = useAppSelector(getBuyerSelectedIds);
  const subHeaderText = useGetHeaderText().subHeaderText;
  const workspaceId = useAppSelector(getWorkspaceId);
  const onGoBack = () => {
    navigation.goBack();
  };
  const [isSearchBarVisible, setIsSearchBarVisible] = useState(false);
  const [selectedCustomerIds, setSelectedCustomerIds] = useState<string[]>([]);

  const { createCampaignViaTemplate, isLoading: addCustomerLaoding } =
    useNewCreateCampaignApi();
  const { customerList, loading, paginatedLoading, handleEndReached } =
    useAllPaginatedCustomerList(isEdit);
  const {
    campaignCustomerData,
    handleCustomerEndReached,
    pageNo: customerPageNo,
    config: customerConfig,
    fetchCampaignCustomerApiCall,
    resetPageNo,
  } = useCampaignCustomer({
    campaignId,
    selectedHeaderOptionId: 0,
  });

  const [removeCustomerFromCampaign, removeCustomerFromCampaignResponse] =
    useRemoveCustomerFromCampaignMutation();

  const onContinuePress = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STACK, {
      screen: ZONOAPPROUTES.CAMPAIGN_REVIEW_VIA_TEMPLATE,
      params: { campaignId, isEdit },
    });
  };

  const toggleSearchBar = () => {
    setIsSearchBarVisible((prev) => !prev);
  };
  const onAddPress = () => {
    addCustomerModalRef.current?.present();
  };

  const onAddCampaignCustomerPress = (ids: string[]) => {
    const payload = {
      sendNow: false,
      customerIds: ids,
      campaignId,
    };
    createCampaignViaTemplate(
      payload,
      (response) => onSuccess(ids),
      (error) => onError()
    );
  };

  const onSuccess = (ids: string[]) => {
    resetPageNo();
    addCustomerModalRef.current?.close();
    fetchCampaignCustomerApiCall(campaignId);
    dispatch(
      showToast({
        type: ErrorVariants.SUCCESS,
        message: `${getMetricValue(ids.length)} Customers Added`,
        canDisplay: true,
        responseStatus: 'Success',
      })
    );
  };

  const onError = () => {
    dispatch(
      showToast({
        type: ErrorVariants.DANGER,
        message: Strings.SOMETHING_WENT_WRONG,
        canDisplay: true,
        responseStatus: 'Error',
      })
    );
  };

  const onCustomerPressFromModal = (id: string) => {
    setSelectedCustomerIds((prevSelectedIds) => {
      if (prevSelectedIds.includes(id)) {
        return prevSelectedIds.filter((customerId) => customerId !== id);
      } else {
        return [...prevSelectedIds, id];
      }
    });
  };

  const onRemovePress = (id: string) => {
    removeCustomerFromCampaign({
      campaignId,
      sellerWorkspaceId: workspaceId,
      customerIds: [id],
    })
      .unwrap()
      .then(({ message }) => {
        resetPageNo();
        fetchCampaignCustomerApiCall(campaignId);
        dispatch(updatedBuyerSelectedIds(id));
        dispatch(
          showToast({
            type: ErrorVariants.SUCCESS,
            message: message,
            canDisplay: true,
            responseStatus: 'Success',
          })
        );
      })
      .catch(() => {
        onError();
      });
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

      <View style={[globalStyles.flex1]}>
        {isEdit ? (
          <CampaignCustomerView
            totalCustomer={0}
            campaignCustomerData={campaignCustomerData}
            pageNo={customerPageNo}
            handleEndReached={handleCustomerEndReached}
            isLoading={customerConfig?.loading}
            isPaging={customerConfig?.paginatedLoading}
            needSearchIcon={false}
            onAddPress={onAddPress}
            isEdit={isEdit}
            onRemovePress={onRemovePress}
            removeLoader={removeCustomerFromCampaignResponse.isLoading}
          />
        ) : (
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
        )}
      </View>
      {allSelectedCustomerIds?.length > 0 && (
        <View style={[globalStyles.pB16]}>
          <NextActionButton
            rightActionText={Strings.CONTINUE}
            leftText={`${getMetricValue(allSelectedCustomerIds?.length)} ${
              allSelectedCustomerIds?.length > 1
                ? 'Customers Selected'
                : 'Customer Selected'
            }`}
            onNextActionPress={onContinuePress}
            showLoader={false}
          />
        </View>
      )}
      <AddCampaignCustomerModal
        ref={addCustomerModalRef}
        closeModal={() => {
          setSelectedCustomerIds([]);
          addCustomerModalRef.current?.close();
        }}
        onAddCampaignCustomer={(ids) => onAddCampaignCustomerPress(ids)}
        showLoader={addCustomerLaoding}
        selectedCustomerIds={selectedCustomerIds}
        onCustomerPress={(id) => onCustomerPressFromModal(id)}
        onClearAllPress={() => setSelectedCustomerIds([])}
      />
    </View>
  );
};
