import React, { useRef, useState } from 'react';
import { FlatList, View } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import {
  dispatch,
  useAppSelector,
  getCurrentChannel,
  updatedBuyerSelectedIds,
  showToast,
  ErrorVariants,
  useRemoveCustomerFromCampaignMutation,
  getWorkspaceId,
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
  useCampaignCustomer,
  CampaignCustomerView,
  AddCampaignCustomerModal,
  useNewCreateCampaignApi,
  GradientButton,
  ScreenWrapper,
} from '@zonofi/zono-app';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

export const CampaignCustomerScreen: React.FC<
  CampaignStackNavProps<'CampaignCustomerScreen'>
> = ({ navigation, route }) => {
  const { campaignId = '', isEdit = false } = route?.params ?? {};
  const addCustomerModalRef = useRef<BottomSheetModal>(null);
  const channel = useAppSelector(getCurrentChannel);
  const { channelName } = channel || {};
  const subHeaderText = useGetHeaderText().subHeaderText;
  const workspaceId = useAppSelector(getWorkspaceId);
  const customerSelectedIds = useAppSelector(getBuyerSelectedIds);

  const onGoBack = () => {
    navigation.goBack();
  };
  const [isSearchBarVisible, setIsSearchBarVisible] = useState(false);
  const [localSelectedCustomerIds, setLocalSelectedCustomerIds] = useState<
    string[]
  >([]);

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
    setLocalSelectedCustomerIds([]);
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
    setLocalSelectedCustomerIds([]);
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

  const onCustomerPressFromModal = (id: string | string[]) => {
    if (Array.isArray(id)) {
      setLocalSelectedCustomerIds((prevSelectedIds) => {
        const newSelectedIds = [...prevSelectedIds];
        id.forEach((customerId) => {
          if (newSelectedIds.includes(customerId)) {
            newSelectedIds.splice(newSelectedIds.indexOf(customerId), 1);
          } else {
            newSelectedIds.push(customerId);
          }
        });
        return newSelectedIds;
      });
    } else {
      setLocalSelectedCustomerIds((prevSelectedIds) => {
        if (prevSelectedIds.includes(id)) {
          return prevSelectedIds.filter((customerId) => customerId !== id);
        } else {
          return [...prevSelectedIds, id];
        }
      });
    }
  };

  const onRemovePress = (id: string | string[]) => {
    const customerIds = Array.isArray(id) ? id : [id];

    removeCustomerFromCampaign({
      campaignId,
      sellerWorkspaceId: workspaceId,
      customerIds: customerIds,
    })
      .unwrap()
      .then(({ message }) => {
        resetPageNo();
        fetchCampaignCustomerApiCall(campaignId);
        dispatch(updatedBuyerSelectedIds({ id }));
        onCustomerPressFromModal(id);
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
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].cloudedPearl }]}
    >
      <HeaderWithSteps
        headerText={isEdit ? Strings.EDIT_CAMPAIGN : Strings.CREATE_CAMPAIGN}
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
            checkMode="both"
            showSelection={true}
            onCustomerEditPress={(id) => onCustomerPressFromModal(id)}
            selectedCustomerIds={localSelectedCustomerIds}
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
        )}
      </View>
      {localSelectedCustomerIds?.length > 0 ? (
        <View style={[globalStyles.pB16]}>
          <NextActionButton
            rightActionText={Strings.DELETE}
            leftText={`${getMetricValue(localSelectedCustomerIds?.length)} ${
              localSelectedCustomerIds?.length > 1
                ? Strings.CUSTOMERS_SELECTED
                : Strings.CUSTOMER_SELECTED
            }`}
            onNextActionPress={() => onRemovePress(localSelectedCustomerIds)}
            showLoader={removeCustomerFromCampaignResponse.isLoading}
          />
        </View>
      ) : (
        <View style={[globalStyles.pB16]}>
          <NextActionButton
            rightActionText={Strings.NEXT}
            leftText={`${getMetricValue(customerSelectedIds?.length)} ${
              customerSelectedIds?.length > 1
                ? Strings.CUSTOMERS_SELECTED
                : Strings.CUSTOMER_SELECTED
            }`}
            onNextActionPress={onContinuePress}
            showLoader={false}
          />
        </View>
      )}
      <AddCampaignCustomerModal
        ref={addCustomerModalRef}
        closeModal={() => {
          setLocalSelectedCustomerIds([]);
          addCustomerModalRef.current?.close();
        }}
        onAddCampaignCustomer={(ids) => onAddCampaignCustomerPress(ids)}
        showLoader={addCustomerLaoding}
        selectedCustomerIds={localSelectedCustomerIds}
        onCustomerPress={(item) => onCustomerPressFromModal(item?.id)}
        onClearAllPress={() => setLocalSelectedCustomerIds([])}
      />
    </ScreenWrapper>
  );
};
