import React, { useMemo } from 'react';
import { BackHandler, View } from 'react-native';
import {
  dispatch,
  getWorkspaceId,
  useAppSelector,
  updateHeaderSteps,
  getCurrentChannel,
  updateTemplateData,
  WhatsappTemplateData,
  updateTemplateCampaignType,
  MobileSiftScreen,
  ListFilterKeys,
  getMobileAppliedFilterByScreen,
  useGetCampaignCustomTemplatesMutation,
  getSelectedPrincipalAccount,
  getMobileFilterByScreen,
  updateSelectedIds,
  updatedBuyerSelectedIds,
} from '@zonofi/seller-rtk-store';
import {
  colors,
  Strings,
  globalStyles,
  TemplateView,
  ACTUAL_WIDTH,
  ACTUAL_HEIGHT,
  ZONOAPPROUTES,
  HeaderWithSteps,
  useGetHeaderText,
  TemplateTypeEnum,
  CampaignStackNavProps,
  TemplateComponentTypeEnum,
  ChipFilter,
  getSelectedFilterIds,
  ScreenWrapper,
  clearAppliedFiltersByType,
  EmptyStateView,
  SVGS,
} from '@zonofi/zono-app';
import { getConfigValue } from '@zonofi/common';
import { FlashList } from '@shopify/flash-list/src';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { lowerCase } from 'lodash';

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
        { id: 1, label: 'Template' },
        { id: 2, label: 'Details' },
        { id: 3, label: 'Products' },
        { id: 4, label: 'Audience' },
        { id: 5, label: 'Settings' },
      ]
    : [
        { id: 1, label: 'Select Template' },
        { id: 2, label: 'Campaign' },
        { id: 3, label: 'Products' },
        { id: 4, label: 'Review' },
      ];

  // redux state
  const workspaceId: string = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const sellerWorkspaceId =
    selectedPrincipal.principalWorkspaceId || workspaceId;
  const channel = useAppSelector(getCurrentChannel);
  const { channelName } = channel || {};
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.CAMPAIGN_TEMPLATES)
  );
  // api
  const [getTemplatesAPI, templatesResponse] =
    useGetCampaignCustomTemplatesMutation();

  // local state
  const [templates, setTemplates] = React.useState<WhatsappTemplateData[]>([]);

  const templateType = useMemo(
    () => getSelectedFilterIds(appliedFilters, ListFilterKeys.TemplateType)[0],
    [appliedFilters]
  );

  const { filters } = useAppSelector(
    getMobileFilterByScreen(MobileSiftScreen.CAMPAIGN_TEMPLATES)
  );

  // derived state
  const filteredTemplates = React.useMemo(() => {
    const oneFormTemplates: WhatsappTemplateData[] = [],
      carousalTemplates: WhatsappTemplateData[] = [];

    templates?.forEach((template) => {
      if (
        template.components.find(
          (item) => item.type === TemplateComponentTypeEnum.carousel
        ) ||
        lowerCase(template?.name)?.includes('carousel')
      ) {
        carousalTemplates.push(template);
      } else oneFormTemplates.push(template);
    });

    switch (templateType) {
      case TemplateTypeEnum.ONE_FORM:
        return oneFormTemplates;
      case TemplateTypeEnum.CAROUSAL:
        return carousalTemplates;
      default:
        return templates;
    }
  }, [templates, templateType]);

  // handler
  const onGoBack = () => {
    clearAppliedFiltersByType(
      MobileSiftScreen.CAMPAIGN_TEMPLATES,
      filters,
      ListFilterKeys.TemplateType
    );
    navigation.goBack();
    return true;
  };

  //effects
  React.useEffect(() => {
    dispatch(updateHeaderSteps(steps));
    dispatch(updateSelectedIds([]));
    dispatch(updatedBuyerSelectedIds(null));
    getTemplatesAPI({
      sellerWorkspaceId,
      searchName: 'campaign',
    });
  }, []);

  React.useEffect(() => {
    if (
      templatesResponse.isSuccess &&
      !templatesResponse.isLoading &&
      templatesResponse.data
    ) {
      const { data: templates } = templatesResponse;
      const approvedCampaigns =
        templates?.filter(
          (x) => x?.status !== TemplateComponentTypeEnum.reject
        ) ?? [];
      const templatesToUse = approvedCampaigns?.filter((x) => !x?.isCustomized);
      setTemplates(templatesToUse);
    }
  }, [envType, templatesResponse]);

  React.useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      onGoBack
    );

    return () => backHandler.remove();
  }, [filters]);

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
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].cloudedPearl }]}
    >
      <HeaderWithSteps
        headerText={Strings.CREATE_CAMPAIGN}
        currentStep={1}
        onGoBack={onGoBack}
        subHeaderText={
          channelName ? `${Strings.THREADS} / ${channelName}` : subHeaderText
        }
      />
      <ChipFilter
        screen={MobileSiftScreen.CAMPAIGN_TEMPLATES}
        filterKey={ListFilterKeys.TemplateType}
      />
      {templatesResponse.isLoading ? (
        <View
          style={[
            globalStyles.flexRow,
            globalStyles.justifyContentSpcbtwn,
            globalStyles.pH16,
            globalStyles.flexWrap,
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
          estimatedItemSize={350}
          ListEmptyComponent={() => (
            <EmptyStateView
              headerText={'No Templates Available'}
              icon={<SVGS.NoProduct />}
            />
          )}
        />
      )}
    </ScreenWrapper>
  );
};
