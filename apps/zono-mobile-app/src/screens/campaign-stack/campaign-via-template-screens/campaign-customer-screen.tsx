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
import { BottomSheetModal } from '@gorhom/bottom-sheet';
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
  ScreenWrapper,
} from '@zonofi/zono-app';
import { isIos } from '@zonofi/common';

export const CampaignCustomerScreen: React.FC<
  CampaignStackNavProps<'CampaignCustomerScreen'>
> = ({ navigation, route }) => {
  // Constants and Refs
  const { campaignId = '', isEdit = false } = route?.params ?? {};
  const addCustomerModalRef = useRef<BottomSheetModal>(null);

  // Selectors and Hooks
  const channel = useAppSelector(getCurrentChannel);
  const { channelName } = channel || {};
  const subHeaderText = useGetHeaderText().subHeaderText;
  const workspaceId = useAppSelector(getWorkspaceId);
  const customerSelectedIds = useAppSelector(getBuyerSelectedIds);

  // State
  const [isSearchBarVisible, setIsSearchBarVisible] = useState(false);
  const [localSelectedCustomerIds, setLocalSelectedCustomerIds] = useState<
    string[]
  >([]);

  // API Hooks
  const { createCampaignViaTemplate, isLoading: addCustomerLoading } =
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
  } = useCampaignCustomer({ campaignId, selectedHeaderOptionId: 0 });
  const [removeCustomerFromCampaign, removeCustomerFromCampaignResponse] =
    useRemoveCustomerFromCampaignMutation();

  // Handlers
  const onGoBack = () => navigation.goBack();
  const toggleSearchBar = () => setIsSearchBarVisible((prev) => !prev);

  const onAddPress = () => {
    setLocalSelectedCustomerIds([]);
    addCustomerModalRef.current?.present();
  };

  const onContinuePress = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STACK, {
      screen: ZONOAPPROUTES.CAMPAIGN_REVIEW_VIA_TEMPLATE,
      params: { campaignId, isEdit },
    });
  };

  const handleCustomerSelection = (id: string | string[]) => {
    setLocalSelectedCustomerIds((prev) => {
      const ids = Array.isArray(id) ? id : [id];
      return ids.reduce(
        (acc, customerId) =>
          prev.includes(customerId)
            ? acc.filter((cId) => cId !== customerId)
            : [...acc, customerId],
        [...prev]
      );
    });
  };

  const handleCustomerRemoval = async (id: string | string[]) => {
    const customerIds = Array.isArray(id) ? id : [id];

    try {
      const { message } = await removeCustomerFromCampaign({
        campaignId,
        sellerWorkspaceId: workspaceId,
        customerIds,
      }).unwrap();

      resetPageNo();
      fetchCampaignCustomerApiCall(campaignId);
      dispatch(updatedBuyerSelectedIds({ id }));
      handleCustomerSelection(id);

      showSuccessToast(message);
    } catch {
      showErrorToast();
    }
  };

  const handleAddCustomers = (ids: string[]) => {
    createCampaignViaTemplate(
      {
        sendNow: false,
        customerIds: ids,
        campaignId,
      },
      () => {
        resetPageNo();
        addCustomerModalRef.current?.close();
        fetchCampaignCustomerApiCall(campaignId);
        setLocalSelectedCustomerIds([]);
        showSuccessToast(`${getMetricValue(ids.length)} Customers Added`);
      },
      showErrorToast
    );
  };

  const showSuccessToast = (message: string) => {
    dispatch(
      showToast({
        type: ErrorVariants.SUCCESS,
        message,
        canDisplay: true,
        responseStatus: 'Success',
      })
    );
  };

  const showErrorToast = () => {
    dispatch(
      showToast({
        type: ErrorVariants.DANGER,
        message: Strings.SOMETHING_WENT_WRONG,
        canDisplay: true,
        responseStatus: 'Error',
      })
    );
  };

  // Render Helpers
  const renderFooterButton = () => {
    const selectedIds =
      localSelectedCustomerIds?.length > 0
        ? localSelectedCustomerIds
        : customerSelectedIds;

    const count = selectedIds.length;
    const isMultiple = count > 1;
    const text = `${getMetricValue(count)} ${
      isMultiple ? Strings.CUSTOMERS_SELECTED : Strings.CUSTOMER_SELECTED
    }`;

    return (
      <View style={[globalStyles.pB16]}>
        <NextActionButton
          rightActionText={
            localSelectedCustomerIds?.length > 0 ? Strings.DELETE : Strings.NEXT
          }
          leftText={text}
          onNextActionPress={
            localSelectedCustomerIds?.length > 0
              ? () => handleCustomerRemoval(localSelectedCustomerIds)
              : onContinuePress
          }
          showLoader={
            localSelectedCustomerIds?.length > 0
              ? removeCustomerFromCampaignResponse.isLoading
              : false
          }
        />
      </View>
    );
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
            onRemovePress={handleCustomerRemoval}
            removeLoader={removeCustomerFromCampaignResponse.isLoading}
            checkMode="both"
            showSelection={true}
            onCustomerEditPress={(id) => handleCustomerSelection(id)}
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

      {renderFooterButton()}

      <AddCampaignCustomerModal
        ref={addCustomerModalRef}
        closeModal={() => {
          setLocalSelectedCustomerIds([]);
          addCustomerModalRef.current?.close();
        }}
        onAddCampaignCustomer={handleAddCustomers}
        showLoader={addCustomerLoading}
        selectedCustomerIds={localSelectedCustomerIds}
        onCustomerPress={(item) => handleCustomerSelection(item?.id)}
        onClearAllPress={() => setLocalSelectedCustomerIds([])}
      />
    </ScreenWrapper>
  );
};
