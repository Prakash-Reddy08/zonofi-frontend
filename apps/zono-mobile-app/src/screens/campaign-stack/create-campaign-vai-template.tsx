import React, { useEffect, useMemo, useRef, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import {
  dispatch,
  showToast,
  CampaignType,
  ErrorVariants,
  useAppSelector,
  getCurrentChannel,
} from '@zonofi/seller-rtk-store';
import {
  Text,
  colors,
  Strings,
  Divider,
  MediaFile,
  globalStyles,
  GradientButton,
  HeaderWithSteps,
  InputKeyboardType,
  CreateCampaignType,
  CampaignTrackingCTWA,
  CampaignStackNavProps,
  CampaignTemplateBuilder,
  TemplateComponentTypeEnum,
} from '@zonofi/zono-app';
import { valueRequired } from '@zonofi/common';
import ImagePicker, { Options } from 'react-native-image-crop-picker';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const imagePickerConfig = {
  cropping: true,
  freeStyleCropEnabled: true,
  mediaType: 'photo',
  compressImageQuality: 0.6,
};

const highlightedMessageOptions = [
  {
    id: 0,
    value: 'customer_contact_name',
    label: 'Customer Contact Name',
  },
  {
    id: 1,
    value: 'customer_firm_name',
    label: 'Customer Firm Name',
  },
  {
    id: 2,
    value: 'seller_firm_name',
    label: 'Seller Firm Name',
  },
  {
    id: 3,
    value: 'seller_waba_number',
    label: 'Seller Waba Number',
  },
  {
    id: 4,
    value: 'seller_waba_number_wa.me_link',
    label: 'Seller Waba Number Wa.me Link',
  },
  {
    id: 5,
    value: 'custom_message',
    label: 'Custom Message',
  },
];

export const CreateCampaignViaTemplate: React.FC<
  CampaignStackNavProps<'CreateCampaignViaTemplate'>
> = ({ navigation, route }) => {
  const { template, templateType } = route?.params ?? {};
  const channel = useAppSelector(getCurrentChannel);
  const { channelName } = channel || {};

  const scrollViewRef = useRef<KeyboardAwareScrollView>(null);

  const onGoBack = () => {
    navigation.goBack();
  };
  const bodyPart = template.components.find(
    (item) => item.type === TemplateComponentTypeEnum.body
  );

  const [modalOpen, setModalOpen] = useState(false);
  const [bodyPartKeysData, setBodyPartKeysData] = useState<
    {
      key: string;
      label: string;
      value: string;
    }[]
  >([]);
  const [selectedHighlightedKey, setSelectedHighlightedKey] = useState('');

  useEffect(() => {
    if (bodyPart?.text) {
      const regex = /\*\{\{(\d+)\}\}\*/g;
      let match;
      const placeholdersArray = [];

      while ((match = regex.exec(bodyPart.text)) !== null) {
        placeholdersArray.push({
          key: `{{${match[1]}}}`,
          label: '',
          value: '',
        });
      }
      setBodyPartKeysData(placeholdersArray);
    }
  }, [bodyPart]);

  const [mediafile, setMediafile] = useState<MediaFile | null>(null);

  const [isEnabled, setIsEnabled] = useState(false);
  const [ctwaInfo, setCtwaInfo] = useState<{
    [key: string]: string;
  }>({
    facebookAd: '',
    postId: '',
  });
  const [errors, setErrors] = useState<{
    [key: string]: boolean;
  }>({
    facebookAd: true,
    postId: true,
  });

  const [highlightedMessageData, setHighlightedMessageData] = useState(
    highlightedMessageOptions
  );

  const ctwaInputs = useMemo(
    () => [
      {
        key: 'facebookAd',
        label: `${Strings.FACEBOOK_AD_ID} *`,
        keyboardType: InputKeyboardType.TEXT,
        validationRules: [valueRequired],
      },
      {
        key: 'postId',
        label: `${Strings.POST_ID} *`,
        keyboardType: InputKeyboardType.TEXT,
        validationRules: [valueRequired],
      },
    ],
    []
  );

  const [campaignTypeData, setCampaignTypeData] = useState<CampaignType[]>([
    {
      id: 1,
      title: Strings.BOOK_ORDERS,
      description: Strings.DISPLAY_PRODUCTS_PRICE,
      selected: true,
      first: true,
      value: 'order',
    },
    {
      id: 2,
      title: Strings.BOOK_ENQUIRES,
      description: Strings.DISPLAY_PRODUCTS_PRICE,
      selected: false,
      last: true,
      value: 'enquiry',
    },
  ]);

  const onUploadImagePress = () => {
    try {
      ImagePicker.openPicker(imagePickerConfig as Options).then((media) => {
        if (media.size > 5000) {
          dispatch(
            showToast({
              type: ErrorVariants.DANGER,
              message: Strings.IMAGE_SIZE_ERROR,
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

  const onCTWASwitch = () => setIsEnabled((prev) => !prev);

  const onCampaignTypePress = (id: number) => {
    setCampaignTypeData((prev) =>
      prev.map((item) => ({ ...item, selected: item.id === id }))
    );
  };

  const onHighlightedMessagePress = (key: string) => {
    setSelectedHighlightedKey(key);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  const onHighlightedDataUpdate = (item: {
    id: number;
    value: string;
    label: string;
  }) => {
    setBodyPartKeysData((prevBodyPartKey) =>
      prevBodyPartKey.map((bodyPart) =>
        bodyPart.key === selectedHighlightedKey
          ? { ...bodyPart, label: item.value, value: item.label }
          : bodyPart
      )
    );
    const updatedhighlightedMessageData = highlightedMessageData.filter(
      (data) => data.id !== item.id
    );
    setHighlightedMessageData(updatedhighlightedMessageData);
    closeModal();
  };

  const onCustomMessageChange = (text: string, key: string) => {
    if (text) {
      // const updatedText = bodyPartData.text.replace(key, `{{${text}}}`);
      // setBodyPartData({
      //   ...bodyPartData,
      //   text: updatedText,
      // });
    }
  };

  const onContinuePress = () => {
    console.log('bodyPartKeysData=-=-=-<>>', bodyPartKeysData);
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
        currentStep={2}
        onGoBack={onGoBack}
        subHeaderText={`${Strings.THREADS} / ${channelName}`}
      />
      <KeyboardAwareScrollView
        ref={scrollViewRef}
        keyboardShouldPersistTaps={'handled'}
        enableOnAndroid={true}
        showsVerticalScrollIndicator={false}
        extraScrollHeight={200}
        enableAutomaticScroll={true}
      >
        <View
          style={[globalStyles.pH16, globalStyles.pT14, globalStyles.pB100]}
        >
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
            {`${Strings.ACCEPTED_FILE} ${Strings.ADD_TEXT_IN_PLACEHOLDER}`}
          </Text>

          {/* Campaign details */}
          <CampaignTemplateBuilder
            mediafile={mediafile}
            onCrossPress={() => setMediafile(null)}
            onUploadImagePress={onUploadImagePress}
            bodyPart={bodyPart}
            bodyPartKeysData={bodyPartKeysData}
            onMessagePartPress={onHighlightedMessagePress}
            onCustomMessageChange={onCustomMessageChange}
            templateType={templateType}
            selectedHighlightedKey={selectedHighlightedKey}
          />

          {/* Campaign ctwa */}
          <CampaignTrackingCTWA
            onCTWASwitch={onCTWASwitch}
            isEnabled={isEnabled}
            ctwaInputs={ctwaInputs}
            ctwaInfo={ctwaInfo}
            onCtwaInfoChangeText={(key, text) =>
              setCtwaInfo((prev) => ({
                ...prev,
                [key]: text,
              }))
            }
            onValidate={(key, isValid) => {
              if (isValid === errors[key]) {
                setErrors((prev) => ({
                  ...prev,
                  [key]: !isValid,
                }));
              }
            }}
          />

          {/* Campaign Type */}
          <CreateCampaignType
            campaignTypeData={campaignTypeData}
            onCampaignTypePress={onCampaignTypePress}
          />
        </View>
      </KeyboardAwareScrollView>

      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posLeft16,
          globalStyles.posRight16,
          globalStyles.posBottom12,
        ]}
      >
        <GradientButton
          onPress={onContinuePress}
          text={Strings.CONTINUE}
          gradientColor={Object.values(colors.lightTheme.secondaryGradient)}
          disabled={false}
          isLoading={false}
        />
      </View>
      {modalOpen && (
        <View
          style={[
            globalStyles.posAbsolute,
            globalStyles.posTop0,
            globalStyles.posLeft0,
            globalStyles.posRight0,
            globalStyles.posBottom0,
            globalStyles.alCentJcCenter,
          ]}
        >
          <View
            style={[
              globalStyles.borderRd5,
              {
                backgroundColor: colors['lightTheme'].white,
                elevation: 2,
              },
            ]}
          >
            {highlightedMessageData.map((item, index) => (
              <TouchableOpacity
                key={index}
                activeOpacity={0.7}
                onPress={() => onHighlightedDataUpdate(item)}
              >
                <Text
                  style={[
                    globalStyles.ttHovesMedium16,
                    globalStyles.pH16,
                    globalStyles.pV12,
                    { color: colors['lightTheme'].secondaryBlack },
                  ]}
                >
                  {item.label}
                </Text>
                <Divider
                  style={{ backgroundColor: colors['lightTheme'].cloudedPearl }}
                />
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}
    </View>
  );
};
