import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { View } from 'react-native';
import {
  SVGS,
  colors,
  Strings,
  TopHeader,
  globalStyles,
  ACTUAL_WIDTH,
  ZONOAPPROUTES,
  SelectionTabs,
  CampaignMenuModal,
  useCampaignDetails,
  useCampaignProduct,
  useCampaignCustomer,
  CampaignDetailsView,
  CampaignCustomerView,
  CampaignProductsView,
  CampaignStackNavProps,
  useGetIsUserPermitted,
  useCreateCampaign,
  ScreenWrapper,
  SelectedTabData,
} from '@zonofi/zono-app';
import {
  clearMobileAppliedFiltersByScreen,
  dispatch,
  getUserData,
  ListFilterKeys,
  MobileSiftScreen,
  TrackEventType,
  updateHeaderSteps,
  updateMobileFiltersByScreen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { camelCase, isEmpty, startCase } from 'lodash';
import { useFocusEffect } from '@react-navigation/native';

const fromPromotionsteps = [
  { id: 1, label: 'Edit Template' },
  { id: 2, label: 'Campaign' },
  { id: 3, label: 'Products' },
  { id: 4, label: 'Customers' },
  { id: 5, label: 'Review' },
];

const fromThreadsteps = [
  { id: 1, label: 'Edit Template' },
  { id: 2, label: 'Campaign' },
  { id: 3, label: 'Products' },
  { id: 4, label: 'Review' },
];

export const CampaignDetailsScreen: React.FC<
  CampaignStackNavProps<'CampaignDetailsScreen'>
> = ({ navigation, route }) => {
  // Destructuring route params
  const { id: campaignId, fromScreen = '', metric = '' } = route?.params ?? {};

  // Redux Selectors
  const userData = useAppSelector(getUserData);
  const { workspaceRoles } = userData || {};
  const isAdmin = workspaceRoles?.[0] === 'adm';
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const campaignPublishPermitted = useGetIsUserPermitted(['campaign_publish']);
  const campaignWritePermitted = useGetIsUserPermitted(['campaign_write']);

  const [menuOptionsOpen, setMenuOptionsOpen] = useState(false);
  const [headerSelectionTab, setHeaderOptions] = useState([
    {
      id: 0,
      title: Strings.CUSTOMERS,
      isSelected: true,
      eventType: TrackEventType.VIEW_CUSTOMERS,
    },
    {
      id: 1,
      title: Strings.PRODUCTS,
      isSelected: false,
      eventType: TrackEventType.CAMPAIGN_PRODUCT_LIST,
    },
    {
      id: 2,
      title: Strings.DETAILS,
      isSelected: false,
      eventType: TrackEventType.CAMPAIGN_DETAILS,
    },
  ]);
  const [selectedHeaderOptionId, setSelectedHeaderOptionId] = useState(0);

  useEffect(() => {
    if (fromScreen === ZONOAPPROUTES.THREAD_SCREEN) {
      setSelectedHeaderOptionId(2);
      const updatedOptions = headerSelectionTab.map((option) =>
        option.title === Strings.DETAILS
          ? { ...option, isSelected: true }
          : { ...option, isSelected: false }
      );
      setHeaderOptions(updatedOptions);
    }
  }, [fromScreen]);

  const { fetchCampaignByIdApiCall, campaignDetails } = useCampaignDetails(
    campaignId,
    selectedHeaderOptionId
  );

  const {
    productVariantsData,
    pageNo: productPageNo,
    config: productConfig,
    handleProductEndReached,
    productCount,
  } = useCampaignProduct(campaignId, selectedHeaderOptionId);

  const {
    campaignCustomerData,
    handleCustomerEndReached,
    pageNo: customerPageNo,
    config: customerConfig,
  } = useCampaignCustomer({
    campaignId,
    selectedHeaderOptionId,
    isPublished: !isEmpty(campaignDetails?.data?.publishedDate),
    metricValue: metric,
  });

  const {
    channel,
    onSendCampaign,
    showLockedCustomerMsg,
    allSendCampaignApiLoading,
  } = useCreateCampaign({
    campaignId: String(campaignId),
    isEdit: false,
    fromScreen,
    publishDate: campaignDetails.data?.publishedDate,
    publishCampaignSuccess: () => {
      fetchCampaignByIdApiCall();
    },
  });

  const { isLockedCustomer } = channel || {};

  // Permission Check (memoized)
  const { campaignPublish, campaignWrite } = useMemo(() => {
    return {
      campaignPublish: campaignPublishPermitted,
      campaignWrite: campaignWritePermitted,
    };
  }, [campaignPublishPermitted, campaignWritePermitted]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, []);

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(
          updateMobileFiltersByScreen({
            screen: MobileSiftScreen.CAMPAIGN_CUSTOMERS,
            filter: {
              listFilter: {
                [ListFilterKeys.CampaignMetrics]: {
                  multiSelect: false,
                  value: [],
                },
              },
            },
          })
        );
        dispatch(
          clearMobileAppliedFiltersByScreen({
            screen: MobileSiftScreen.CAMPAIGN_CUSTOMERS,
          })
        );

        dispatch(
          updateMobileFiltersByScreen({
            screen: MobileSiftScreen.CAMPAIGN_PRODUCTS,
            filter: {
              listFilter: {
                [ListFilterKeys.CampaignProductCategories]: {
                  multiSelect: false,
                  value: [],
                },
              },
            },
          })
        );
        dispatch(
          clearMobileAppliedFiltersByScreen({
            screen: MobileSiftScreen.CAMPAIGN_PRODUCTS,
          })
        );
      };
    }, [])
  );

  // Menu Options Data (memoized)
  const menuOptionsData = useMemo(
    () => [
      {
        text: Strings.EDIT,
        icon: <SVGS.EditBlack />,
        onPress: () => {
          timeoutRef.current = setTimeout(() => {
            setMenuOptionsOpen(false);
            dispatch(
              updateHeaderSteps(
                fromScreen === ZONOAPPROUTES.THREAD_SCREEN
                  ? fromThreadsteps
                  : fromPromotionsteps
              )
            );
            //@ts-ignore
            navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STACK, {
              screen: ZONOAPPROUTES.CREATE_CAMPAIGN_VIA_TEMPLATE,
              params: { campaignId, isEdit: true },
            });
          }, 200);
        },
      },
    ],
    [campaignId, navigation]
  );

  // Header Selection Tab Handler
  const onHeaderSelectionTabPress = (item: SelectedTabData) => {
    setSelectedHeaderOptionId(Number(item.id));
    const updatedOptions = headerSelectionTab.map((option) =>
      option.id === item.id
        ? { ...option, isSelected: true }
        : { ...option, isSelected: false }
    );
    setHeaderOptions(updatedOptions);
  };

  // Navigation Handlers
  const handleGoBack = () => {
    if (fromScreen === ZONOAPPROUTES.CAMPAIGN_STATUS_SCREEN) {
      //@ts-ignore
      navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
        screen: ZONOAPPROUTES.HOME_SCREEN,
      });
    } else {
      navigation.canGoBack() && navigation.goBack();
    }
  };

  const handleMenuToggle = () => setMenuOptionsOpen((prev) => !prev);

  const onCampaignPublishPress = () => {
    if (isLockedCustomer) {
      showLockedCustomerMsg();
    } else onSendCampaign();
  };

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].cloudedPearl }]}
    >
      <TopHeader
        headerText={startCase(camelCase(Strings.CAMPAIGN_DETAILS))}
        onGoBack={handleGoBack}
        subHeaderText={
          campaignDetails?.isLoading
            ? '....'
            : moment(campaignDetails.data?.createdDate).format(
                'MMMM D, YYYY h:mm A'
              )
        }
        subHeaderTextWidth={ACTUAL_WIDTH * 0.8}
        onMenuOptionClick={campaignWrite && handleMenuToggle}
      />

      <SelectionTabs
        selectionTabs={headerSelectionTab}
        onSelectedTabPress={onHeaderSelectionTabPress}
      />

      {selectedHeaderOptionId === 0 ? (
        <CampaignCustomerView
          totalCustomer={Number(campaignDetails?.data?.customerCount)}
          campaignCustomerData={campaignCustomerData}
          pageNo={customerPageNo}
          handleEndReached={handleCustomerEndReached}
          isLoading={customerConfig?.loading}
          isPaging={customerConfig?.paginatedLoading}
        />
      ) : selectedHeaderOptionId === 1 ? (
        <CampaignProductsView
          productVariantsData={productVariantsData}
          pageNo={productPageNo}
          productCount={productCount}
          isLoading={productConfig?.loading}
          isPaging={productConfig?.paginatedLoading}
          handleEndReached={handleProductEndReached}
        />
      ) : (
        <CampaignDetailsView
          isAdmin={isAdmin}
          campaignPublishAllowed={campaignPublish}
          campaignDetails={campaignDetails}
          showLoader={allSendCampaignApiLoading}
          onCampaignPublishPress={onCampaignPublishPress}
        />
      )}

      <CampaignMenuModal
        menuOptionsOpen={menuOptionsOpen}
        onRequestClose={handleMenuToggle}
        menuOptionsData={menuOptionsData}
      />
    </ScreenWrapper>
  );
};
