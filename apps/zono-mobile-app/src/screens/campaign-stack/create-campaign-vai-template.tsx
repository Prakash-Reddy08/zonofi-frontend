import React, { useState } from 'react';
import { View } from 'react-native';
import {
  ErrorVariants,
  dispatch,
  getCurrentChannel,
  showToast,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  CampaignStackNavProps,
  HeaderWithSteps,
  Strings,
  colors,
  globalStyles,
  Text,
  MediaFile,
  ACTUAL_WIDTH,
  ACTUAL_HEIGHT,
  DocumentView,
  UploadFileView,
  TemplateComponentTypeEnum,
  CampaignHeaderSection,
  CampaignTemplateMessageBody,
  CampaignCarouselSection,
} from '@zonofi/zono-app';
import { isEmpty, isNull } from 'lodash';
import ImagePicker, { Options } from 'react-native-image-crop-picker';

const imagePickerConfig = {
  cropping: true,
  freeStyleCropEnabled: true,
  mediaType: 'photo',
  compressImageQuality: 0.6,
};

export const CreateCampaignViaTemplate: React.FC<
  CampaignStackNavProps<'CreateCampaignViaTemplate'>
> = ({ navigation, route }) => {
  const { template } = route?.params ?? {};
  const channel = useAppSelector(getCurrentChannel);
  const { channelName } = channel || {};

  const onGoBack = () => {
    navigation.goBack();
  };

  const [mediafile, setMediafile] = useState<MediaFile | null>(null);

  const onUploadImagePress = () => {
    try {
      ImagePicker.openPicker(imagePickerConfig as Options).then((media) => {
        if (media.size > 5000) {
          dispatch(
            showToast({
              type: ErrorVariants.DANGER,
              message: 'Image size is larger than expected 5MB',
              canDisplay: true,
              responseStatus: 'Error',
            })
          );
        } else {
          setMediafile({
            path: media.path,
            type: media.mime,
          });
        }
      });
    } catch (error) {
      dispatch(
        showToast({
          type: ErrorVariants.DANGER,
          message: Strings.SOMETHING_WENT_WRONG,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  };

  const bodyPart = template.components.find(
    (item) => item.type === TemplateComponentTypeEnum.body
  );

  const carouselPart = template.components.find(
    (item) => item.type === TemplateComponentTypeEnum.carousel
  );

  const headerPart = template.components.find(
    (item) => item.type === TemplateComponentTypeEnum.header
  );

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <HeaderWithSteps
        headerText={Strings.CREATE_CAMPAIGN}
        currentStep={2}
        onGoBack={onGoBack}
        subHeaderText={`${Strings.THREADS} / ${channelName}`}
      />
      <View style={[globalStyles.pH16, globalStyles.pV14]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            globalStyles.letterSpaceOneAndtwoTenth,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >
          {Strings.CAMPAIGN_DETAILS}
        </Text>

        <Text
          style={[
            globalStyles.ttHovesMedium12,
            globalStyles.lineHeight14,
            globalStyles.mT8,
            globalStyles.mB12,
            { color: colors['lightTheme'].darkGrey },
          ]}
        >
          {`${Strings.ACCEPTED_FILE} Click on the numbers below to add text in the placeholders.`}
        </Text>

        <View style={[globalStyles.borderRd12]}>
          <View
            style={[
              globalStyles.borderRd12,
              { backgroundColor: colors['lightTheme'].white },
            ]}
          >
            <View style={[globalStyles.p16]}>
              {!isNull(mediafile) && !isEmpty(mediafile) ? (
                <View>
                  <DocumentView
                    item={mediafile}
                    onCrossPress={() => setMediafile(null)}
                    needViewComponent={false}
                    imageWidth={ACTUAL_WIDTH * 0.84}
                    imageHeight={ACTUAL_HEIGHT * 0.196}
                    resizeMode="cover"
                    needBorder={false}
                  />
                </View>
              ) : (
                <UploadFileView
                  onUploadFilePress={onUploadImagePress}
                  title={Strings.UPLOAD_IMAGE}
                />
              )}
              <View style={[globalStyles.mT16]}>
                {!!headerPart && <CampaignHeaderSection header={headerPart} />}
                {!!bodyPart && (
                  <CampaignTemplateMessageBody text={bodyPart.text} />
                )}
                {!!carouselPart?.cards?.length && (
                  <CampaignCarouselSection cards={carouselPart.cards} />
                )}
              </View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};
