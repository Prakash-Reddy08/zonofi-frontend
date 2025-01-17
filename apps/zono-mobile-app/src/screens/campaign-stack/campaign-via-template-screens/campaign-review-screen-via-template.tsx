import { ScrollView, View } from 'react-native';
import {
  Text,
  colors,
  Strings,
  globalStyles,
  HeaderWithSteps,
  useGetHeaderText,
  CampaignStackNavProps,
  CampaignReviewCard,
  TemplateComponentTypeEnum,
  CampaignMoreDataCard,
  AddItemsView,
  ACTUAL_WIDTH,
  getMetricValue,
  DualButtonRow,
  ScheduleCampaignModal,
  useNewCreateCampaignApi,
  TemplateTypeEnum,
} from '@zonofi/zono-app';
import {
  WhatsappTemplateData,
  getBuyerSelectedIds,
  getCampaignName,
  getCampaignType,
  getCtwaInfo,
  getCurrentChannel,
  getMediafile,
  getSelectedIds,
  getTemplateCampaignType,
  getTemplateData,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { isEmpty, lowerCase, upperCase } from 'lodash';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useRef } from 'react';
import moment from 'moment';

export const CampaignReviewScreenViaTemplate: React.FC<
  CampaignStackNavProps<'CampaignReviewScreenViaTemplate'>
> = ({ navigation }) => {
  const channel = useAppSelector(getCurrentChannel);
  const { channelName } = channel || {};
  const subHeaderText = useGetHeaderText().subHeaderText;
  const campaignName = useAppSelector(getCampaignName);
  const mediafile = useAppSelector(getMediafile);
  const template = useAppSelector(getTemplateData);
  const ctwaInfo = useAppSelector(getCtwaInfo);
  const { facebookAd, postId } = ctwaInfo;
  const campaignType = useAppSelector(getCampaignType);
  const selectedProductIds = useAppSelector(getSelectedIds);
  const allSelectedCustomerIds = useAppSelector(getBuyerSelectedIds);
  const templateCampaignType = useAppSelector(getTemplateCampaignType);

  const publishLaterModalRef = useRef<BottomSheetModal>(null);
  const { createCampaignViaTemplate } = useNewCreateCampaignApi();

  const onGoBack = () => {
    navigation.goBack();
  };

  const bodyPart =
    template &&
    template.components.find(
      (item) => item.type === TemplateComponentTypeEnum.body
    );

  const CTWAData = [
    {
      id: 0,
      title: Strings.CAMPAIGN_AD_ID,
      value: facebookAd ?? '',
    },
    {
      id: 1,
      title: Strings.POST_ID,
      value: postId ?? '',
    },
  ];

  const extraInfoSections = [
    {
      key: 'customers',
      title: upperCase(Strings.CUSTOMERS),
      count: allSelectedCustomerIds.length,
      description: 'customers selected',
    },
    {
      key: 'products',
      title: upperCase(Strings.PRODUCTS),
      count: selectedProductIds.length,
      description: 'products selected',
    },
  ];

  const onPublishLater = () => publishLaterModalRef.current?.present();

  const onSchedulePress = (schedule: {
    startDate: string | undefined;
    endDate: string | undefined;
    startTime: string;
    endTime: string;
  }) => {
    const startDate_Time = `${moment(schedule.startDate).format(
      'YYYY-MM-DD'
    )} ${
      !isEmpty(schedule.startTime)
        ? moment(schedule.startTime).format('HH:mm:ss')
        : '00:00:00'
    }`;
    const endDate_Time = `${moment(schedule.endDate).format('YYYY-MM-DD')} ${
      !isEmpty(schedule.endTime)
        ? moment(schedule.endTime).format('HH:mm:ss')
        : '00:00:00'
    }`;

    const payload = {
      mediafile,
      campaignName,
      campaignType,
      productIds: selectedProductIds,
      customerIds: allSelectedCustomerIds.map(String),
      sendNow: false,
      imagePreview:
        templateCampaignType === TemplateTypeEnum.CAROUSAL
          ? 'CAROUSAL'
          : 'LIST',
      template: template as WhatsappTemplateData,
      ctwaInfo: { facebookAd, postId },
      startDateTime: startDate_Time,
      endDateTime: endDate_Time,
    };
    console.log('onSchedulePress payload-==-=-=--=<>>>', payload);

    createCampaignViaTemplate(
      payload,
      (response) => {},
      (error) => {}
    );
  };

  const onPublishNow = () => {
    const payload = {
      mediafile,
      campaignName,
      campaignType,
      productIds: selectedProductIds,
      customerIds: allSelectedCustomerIds.map(String),
      sendNow: true,
      imagePreview:
        templateCampaignType === TemplateTypeEnum.CAROUSAL
          ? 'CAROUSAL'
          : 'LIST',
      template: template as WhatsappTemplateData,
      ctwaInfo: { facebookAd, postId },
    };
    console.log('onPublishNow payload-==-=-=--=<>>>', payload);

    createCampaignViaTemplate(
      payload,
      (response) => {},
      (error) => {}
    );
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
        currentStep={channelName ? 4 : 5}
        onGoBack={onGoBack}
        subHeaderText={
          channelName ? `${Strings.THREADS} / ${channelName}` : subHeaderText
        }
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          globalStyles.pH16,
          globalStyles.pT14,
          globalStyles.pB100,
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            globalStyles.letterSpaceOneAndtwoTenth,
            globalStyles.mB12,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >
          {Strings.CAMPAIGN_DETAILS}
        </Text>
        <CampaignReviewCard mediafile={mediafile} bodyPart={bodyPart} />

        {facebookAd && postId && (
          <>
            <Text
              style={[
                globalStyles.ttHovesDemiBold10,
                globalStyles.letterSpaceOneAndtwoTenth,
                globalStyles.mT24,
                globalStyles.mB12,
                { color: colors['lightTheme'].secondaryBlack },
              ]}
            >
              {Strings.CTWA}
            </Text>
            <CampaignMoreDataCard
              campaignMoreData={CTWAData}
              rowContainerStyle={globalStyles.mB8}
            />
          </>
        )}

        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            globalStyles.letterSpaceOneAndtwoTenth,
            globalStyles.mT24,
            globalStyles.mB12,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >
          {Strings.CAMPAIGN_TYPE}
        </Text>
        <AddItemsView
          containerStyle={{
            ...globalStyles.flexRowAlCenterJcSpaceBetn,
            ...globalStyles.borderRd12,
            elevation: 2,
          }}
          title={
            campaignType === lowerCase(Strings.ORDER)
              ? Strings.BOOK_ORDERS
              : Strings.BOOK_ENQUIRES
          }
          subHeading={Strings.DISPLAY_PRODUCTS_PRICE}
          titleStyle={{ color: colors['lightTheme'].secondaryBlack }}
          subHeadingStyle={{
            ...globalStyles.mT2,
            maxWidth: ACTUAL_WIDTH * 0.9,
          }}
          isDisable
          needLeftIcon={false}
        />

        {extraInfoSections.map(
          (section) =>
            section.count > 0 && (
              <View key={section.key}>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold10,
                    globalStyles.letterSpaceOneAndtwoTenth,
                    globalStyles.mT24,
                    globalStyles.mB12,
                    { color: colors['lightTheme'].secondaryBlack },
                  ]}
                >
                  {section.title}
                </Text>
                <AddItemsView
                  containerStyle={{
                    ...globalStyles.flexRowAlCenterJcSpaceBetn,
                    ...globalStyles.borderRd12,
                    ...globalStyles.pV20,
                    elevation: 2,
                  }}
                  title={`${getMetricValue(section.count)} ${
                    section.description
                  }`}
                  titleStyle={{ color: colors['lightTheme'].secondaryBlack }}
                  isDisable
                  needLeftIcon={false}
                />
              </View>
            )
        )}
      </ScrollView>

      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posBottom12,
          globalStyles.posLeft12,
          globalStyles.posRight12,
        ]}
      >
        <DualButtonRow
          leftButtonText={Strings.PUBLISH_LATER}
          leftOnPress={onPublishLater}
          rightButtonText={Strings.PUBLISH_NOW}
          rightOnPress={onPublishNow}
        />
      </View>

      <ScheduleCampaignModal
        ref={publishLaterModalRef}
        onClose={() => publishLaterModalRef.current?.close()}
        onSchedulePress={onSchedulePress}
      />
    </View>
  );
};
