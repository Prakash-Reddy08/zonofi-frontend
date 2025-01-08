import { useNavigation } from '@react-navigation/native';
import { FlashList } from '@shopify/flash-list/src';
import {
  getWorkspaceId,
  useAppSelector,
  useGetWhatsappTemplatesMutation,
  WhatsappTemplateData,
} from '@zonofi/seller-rtk-store';
import {
  CampaignCarouselSection,
  CampaignHeaderSection,
  CampaignStackNavProps,
  CampaignTemplateMessageBody,
  ChipItem,
  ChipsFilterView,
  colors,
  globalStyles,
  Strings,
  TemplateComponentTypeEnum,
  TopHeader,
} from '@zonofi/zono-app';
import React from 'react';
import { Text, View } from 'react-native';

enum TemplateTypeEnum {
  ALL = 'All',
  ONE_FORM = 'One Form',
  CAROUSAL = 'Carousal',
}

const TEMPLATE_WIDTH = 175;

export const SelectCampaignTemplateScreen: React.FC<
  CampaignStackNavProps<'SelectCampaignTemplateScreen'>
> = () => {
  // redux state and navigation
  const navigation = useNavigation();
  const workspaceId = useAppSelector(getWorkspaceId);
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
    switch (templateType[0]) {
      case TemplateTypeEnum.ONE_FORM:
        return oneFormTemplates;
      case TemplateTypeEnum.CAROUSAL:
        return carousalTemplates;
      default:
        return templatesResponse.data;
    }
  }, [
    templateType,
    oneFormTemplates,
    carousalTemplates,
    templatesResponse.data,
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

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.mB12,
        {
          backgroundColor: colors['lightTheme'].cloudedPearl,
          marginBottom: 80,
        },
      ]}
    >
      <TopHeader headerText="Select Template" onGoBack={onGoBack} />
      <ChipsFilterView
        selectedIds={templateType}
        onPress={onChipItemPress}
        chipsList={chipsFilterList}
      />
      <FlashList
        data={filteredTemplates}
        numColumns={2}
        contentContainerStyle={{
          paddingHorizontal: 8,
        }}
        renderItem={({ item }) => <TemplateView template={item} />}
      />
    </View>
  );
};

interface TemplateViewProps {
  template: WhatsappTemplateData;
}

const TemplateView: React.FC<TemplateViewProps> = ({ template }) => {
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
        globalStyles.gap12,
        globalStyles.borderRd8,
        globalStyles.mV12,
        globalStyles.pV12,
        globalStyles.pH6,
        {
          backgroundColor: colors['lightTheme'].white,
          width: TEMPLATE_WIDTH,
        },
      ]}
    >
      <Text
        style={[
          globalStyles.ttHovesMedium12,
          {
            color: colors['lightTheme'].black,
          },
        ]}
      >
        {Strings.DEFAULT_TEMPLATE}
      </Text>
      {!!headerPart && <CampaignHeaderSection header={headerPart} />}
      {!!bodyPart && (
        <View>
          <CampaignTemplateMessageBody text={bodyPart.text} />
        </View>
      )}
      {!!carouselPart?.cards?.length && (
        <CampaignCarouselSection cards={carouselPart.cards} />
      )}
    </View>
  );
};
