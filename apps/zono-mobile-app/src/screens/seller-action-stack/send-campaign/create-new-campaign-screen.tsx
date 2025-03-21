import { useRef } from 'react';
import { View } from 'react-native';
import {
  colors,
  Strings,
  TopHeader,
  globalStyles,
  ACTUAL_WIDTH,
  useCreateCampaign,
  CreateCampaignType,
  CampaignButtonGroup,
  CampaignProductModal,
  CreateCampaignDetails,
  CreateCompaignProducts,
} from '@zonofi/zono-app';
import {
  dispatch,
  getUserData,
  useAppSelector,
  removeSelectedIds,
  getCampaignsProduct,
  updateCampaignsProductData,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { SellerActionStackNavProps } from '@zonofi/zono-app';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

export const CreateNewCampaignScreen: React.FC<
  SellerActionStackNavProps<'CreateNewCampaignScreen'>
> = ({ navigation, route }) => {
  const campaignId = route?.params?.id ?? '';
  const addProductModalRef = useRef<BottomSheetModal>(null);
  const scrollViewRef = useRef<KeyboardAwareScrollView>(null);
  const campaignProducts = useAppSelector(getCampaignsProduct);
  const userDetails = useAppSelector(getUserData);

  const {
    channel,
    handleGoBack,
    inputs,
    setInputs,
    onUploadImagePress,
    mediafile,
    onRemoveFile,
    editCampaignLoader,
    campaignTypeData,
    onCampaignTypePress,
    onCreateNewCampaign,
    onUpdateCampaign,
    onSendCampaign,
    allSendCampaignApiLoading,
    updateCampaignResponse,
    showLockedCustomerMsg,
  } = useCreateCampaign({
    campaignId,
    isEdit: true,
  });

  const { channelName, isLockedCustomer } = channel || {};
  const { firstName } = userDetails || {};

  return (
    <>
      <View
        style={[
          globalStyles.flex1,
          globalStyles.pB70,
          { backgroundColor: colors['lightTheme'].cloudedPearl },
        ]}
      >
        <TopHeader
          headerText={
            isEmpty(campaignId) ? Strings.CREATE_CAMPAIGN : Strings.END_CAMPAIGN
          }
          onGoBack={handleGoBack}
          subHeaderText={`${Strings.THREADS} / ${channelName}`}
          subHeaderTextWidth={ACTUAL_WIDTH * 0.8}
          truncateText={false}
        />
        <KeyboardAwareScrollView
          ref={scrollViewRef}
          keyboardShouldPersistTaps={'handled'}
          enableOnAndroid={true}
          showsVerticalScrollIndicator={false}
          extraScrollHeight={150}
          enableAutomaticScroll={true}
        >
          <View style={[globalStyles.p16]}>
            {/* CAMPAIGN_DETAILS */}
            <CreateCampaignDetails
              userName={firstName}
              inputs={inputs}
              setInputs={setInputs}
              onUploadImage={onUploadImagePress}
              mediafile={mediafile}
              onRemoveFile={onRemoveFile}
              showLoader={editCampaignLoader}
              needCross={true}
              isNewCampaign={isEmpty(campaignId)}
            />

            {/* CAMPAIGN TYPE */}
            <CreateCampaignType
              campaignTypeData={campaignTypeData}
              onCampaignTypePress={onCampaignTypePress}
              showLoader={editCampaignLoader}
            />

            {/* PRODUCTS IN CAMPAIGN */}
            <CreateCompaignProducts
              onAddProducts={() => addProductModalRef.current?.present()}
              showBottomSpace={false}
            />
          </View>
        </KeyboardAwareScrollView>
      </View>
      <CampaignButtonGroup
        isNewCampaign={isEmpty(campaignId)}
        onCreateNewCampaign={
          isLockedCustomer ? showLockedCustomerMsg : onCreateNewCampaign
        }
        onUpdateCampaign={
          isLockedCustomer ? showLockedCustomerMsg : onUpdateCampaign
        }
        onSendCampaign={
          isLockedCustomer ? showLockedCustomerMsg : onSendCampaign
        }
        disabled={
          mediafile === null ||
          (mediafile && isEmpty(mediafile.path)) ||
          isEmpty(campaignProducts) ||
          !inputs.title.trim() ||
          !inputs.description.trim()
        }
        sendCampaignLoader={allSendCampaignApiLoading}
        updateCampaignLoader={updateCampaignResponse.isLoading}
      />

      <CampaignProductModal
        ref={addProductModalRef}
        onClose={() => {
          if (isEmpty(campaignProducts)) {
            dispatch(updateCampaignsProductData([]));
            dispatch(removeSelectedIds());
          }
          addProductModalRef.current?.close();
        }}
      />
    </>
  );
};
