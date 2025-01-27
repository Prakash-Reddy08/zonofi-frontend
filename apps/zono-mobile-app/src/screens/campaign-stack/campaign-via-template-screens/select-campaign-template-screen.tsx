import React, { useMemo } from 'react';
import { View } from 'react-native';
import {
  dispatch,
  getWorkspaceId,
  useAppSelector,
  updateHeaderSteps,
  getCurrentChannel,
  updateTemplateData,
  WhatsappTemplateData,
  updateTemplateCampaignType,
  useGetWhatsappTemplatesMutation,
} from '@zonofi/seller-rtk-store';
import {
  colors,
  Strings,
  ChipItem,
  globalStyles,
  TemplateView,
  ACTUAL_WIDTH,
  ACTUAL_HEIGHT,
  ZONOAPPROUTES,
  HeaderWithSteps,
  ChipsFilterView,
  useGetHeaderText,
  TemplateTypeEnum,
  CampaignStackNavProps,
  TemplateComponentTypeEnum,
} from '@zonofi/zono-app';
import { getConfigValue } from '@zonofi/common';
import { FlashList } from '@shopify/flash-list/src';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';

export const SelectCampaignTemplateScreen: React.FC<
  CampaignStackNavProps<'SelectCampaignTemplateScreen'>
> = ({ navigation, route }) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);
  const { fromScreen = '' } = route?.params ?? {};
  const envType = getConfigValue('ENV');

  const isFromPromotion = useMemo(() => {
    return fromScreen === ZONOAPPROUTES.PROMOTION_LIST_SCREEN;
  }, [fromScreen]);

  const subHeaderText = useGetHeaderText().subHeaderText;
  const steps = isFromPromotion
    ? [
        { id: 1, label: 'Select Template' },
        { id: 2, label: 'Campaign' },
        { id: 3, label: 'Products' },
        { id: 4, label: 'Customers' },
        { id: 5, label: 'Review' },
      ]
    : [
        { id: 1, label: 'Select Template' },
        { id: 2, label: 'Campaign' },
        { id: 3, label: 'Products' },
        { id: 4, label: 'Review' },
      ];

  // redux state
  const workspaceId: string = useAppSelector(getWorkspaceId);
  const channel = useAppSelector(getCurrentChannel);
  const { channelName } = channel || {};
  // api
  const [getTemplatesAPI, templatesResponse] =
    useGetWhatsappTemplatesMutation();

  // local state
  const [oneFormTemplates, setOneFormTemplates] = React.useState<
    WhatsappTemplateData[]
  >([]);
  const [carousalTemplates, setCarousalTemplates] = React.useState<
    WhatsappTemplateData[]
  >([]);
  const [templateType, setTemplateType] = React.useState<TemplateTypeEnum[]>([
    TemplateTypeEnum.ALL,
  ]);

  // derived state
  const filteredTemplates = React.useMemo(() => {
    const filteredByEnv = templatesResponse.data?.filter((template) => {
      return (
        template.name.includes(envType) ||
        (!template.name.includes('prod') && !template.name.includes('qa'))
      );
    });

    switch (templateType[0]) {
      case TemplateTypeEnum.ONE_FORM:
        return oneFormTemplates.filter(
          (template) =>
            template.name.includes(envType) ||
            (!template.name.includes('prod') && !template.name.includes('qa'))
        );
      case TemplateTypeEnum.CAROUSAL:
        return carousalTemplates.filter(
          (template) =>
            template.name.includes(envType) ||
            (!template.name.includes('prod') && !template.name.includes('qa'))
        );
      default:
        return filteredByEnv;
    }
  }, [
    templateType,
    oneFormTemplates,
    carousalTemplates,
    templatesResponse.data,
    envType,
  ]);

  const chipsFilterList = React.useMemo(
    () => [
      { id: TemplateTypeEnum.ALL, value: TemplateTypeEnum.ALL },
      { id: TemplateTypeEnum.ONE_FORM, value: TemplateTypeEnum.ONE_FORM },
      { id: TemplateTypeEnum.CAROUSAL, value: TemplateTypeEnum.CAROUSAL },
    ],
    []
  );

  // handler
  const onChipItemPress = React.useCallback((item: ChipItem) => {
    setTemplateType((prev) =>
      prev[0] === item.id ? prev : [item.id as TemplateTypeEnum]
    );
  }, []);

  const onGoBack = () => {
    navigation.goBack();
  };

  //effects
  React.useEffect(() => {
    dispatch(updateHeaderSteps(steps));
    getTemplatesAPI({ sellerWorkspaceId: workspaceId, name: 'campaign' });
  }, []);

  React.useEffect(() => {
    if (templatesResponse.isSuccess && !templatesResponse.isLoading) {
      const oneFormTemplates: WhatsappTemplateData[] = [],
        carousalTemplates: WhatsappTemplateData[] = [];

      templatesResponse.data?.forEach((template) => {
        if (
          template.components.find(
            (item) => item.type === TemplateComponentTypeEnum.carousel
          )
        )
          carousalTemplates.push(template);
        else oneFormTemplates.push(template);
      });

      setCarousalTemplates(carousalTemplates);
      setOneFormTemplates(oneFormTemplates);
    }
  }, [templatesResponse]);

  const onTemplatePress = (template: WhatsappTemplateData) => {
    dispatch(updateTemplateData(template));
    const isTemplateCrousal = template?.components.some(
      (item) => item.type === TemplateComponentTypeEnum.carousel
    );

    const templateCampaignType = isTemplateCrousal
      ? TemplateTypeEnum.CAROUSAL
      : TemplateTypeEnum.ONE_FORM;

    dispatch(updateTemplateCampaignType(templateCampaignType));
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CREATE_CAMPAIGN_VIA_TEMPLATE);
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
        currentStep={1}
        onGoBack={onGoBack}
        subHeaderText={
          channelName ? `${Strings.THREADS} / ${channelName}` : subHeaderText
        }
      />
      <ChipsFilterView
        selectedIds={templateType}
        onPress={onChipItemPress}
        chipsList={chipsFilterList}
      />
      {templatesResponse.isLoading ? (
        <View
          style={[
            globalStyles.flexRow,
            globalStyles.justifyContentSpcbtwn,
            globalStyles.pH16,
            { flexWrap: 'wrap' },
          ]}
        >
          {Array.from({ length: 6 }, (_, index) => (
            <ShimmerView
              key={index}
              height={ACTUAL_HEIGHT * 0.3}
              width={(ACTUAL_WIDTH - 44) / 2}
              visible={false}
              shimmerStyle={[globalStyles.mB12, globalStyles.borderRd8]}
            />
          ))}
        </View>
      ) : (
        <FlashList
          data={filteredTemplates}
          numColumns={2}
          contentContainerStyle={{
            paddingLeft: 14,
          }}
          renderItem={({ item }) => (
            <TemplateView template={item} onTemplatePress={onTemplatePress} />
          )}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};
