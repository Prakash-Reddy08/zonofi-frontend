import { useRef } from 'react';
import { ScrollView, View } from 'react-native';
import {
  ACTUAL_WIDTH,
  Strings,
  TopHeader,
  colors,
  globalStyles,
  CreateCampaignDetails,
  CreateCompaignProducts,
  CreateCampaignType,
  CampaignProductModal,
  CampaignButtonGroup,
  useCreateCampaign,
} from '@zonofi/zono-app';
import {
  dispatch,
  removeSelectedIds,
  updateCampaignsProductData,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { SellerActionStackNavProps } from '../../../navigation';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

export const CreateNewCampaignScreen: React.FC<
  SellerActionStackNavProps<'CreateNewCampaignScreen'>
> = ({ navigation, route }) => {
  const campaignId = route?.params?.id ?? '';
  const addProductModalRef = useRef<BottomSheetModal>(null);
  const scrollViewRef = useRef<KeyboardAwareScrollView>(null);

  const {
    channel,
    useDetails,
    campaignProducts,
    handleGoBack,
    inputs,
    setInputs,
    onUploadImagePress,
    mediafile,
    setMediafile,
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
  });

  const { channelName, isLockedCustomer } = channel || {};
  const { firstName } = useDetails || {};

  return (
    <>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[globalStyles.pB80]}
        keyboardShouldPersistTaps="handled"
      >
        <View
          style={[
            globalStyles.flex1,
            globalStyles.mB12,
            { backgroundColor: colors['lightTheme'].cloudedPearl },
          ]}
        >
          <TopHeader
            headerText={Strings.CREATE_CAMPAIGN}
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
            extraScrollHeight={200}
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
                onRemoveFile={() => setMediafile(null)}
                showLoader={editCampaignLoader}
                needCross={!isEmpty(campaignId)}
              />

              {/* CAMPAIGN TYPE */}
              <CreateCampaignType
                campaignTypeData={campaignTypeData}
                onCampaignTypePress={onCampaignTypePress}
              />

              {/* PRODUCTS IN CAMPAIGN */}
              <CreateCompaignProducts
                onAddProducts={() => addProductModalRef.current?.present()}
                showBottomSpace={false}
              />
            </View>
          </KeyboardAwareScrollView>
        </View>
      </ScrollView>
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
