import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  SVGS,
  colors,
  Strings,
  TopHeader,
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
  CampaignTabOptions,
  HEADER_TAB_CONFIG,
  fromThreadsteps,
  fromPromotionsteps,
} from '@zonofi/zono-app';
import {
  clearMobileAppliedFiltersByScreen,
  dispatch,
  getUserData,
  ListFilterKeys,
  MobileSiftScreen,
  updateHeaderSteps,
  updateMobileFiltersByScreen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { camelCase, isEmpty, startCase } from 'lodash';
import { useFocusEffect } from '@react-navigation/native';

export const CampaignDetailsScreen: React.FC<
  CampaignStackNavProps<'CampaignDetailsScreen'>
> = ({ navigation, route }) => {
  const { id: campaignId, fromScreen = '', metric = '' } = route?.params ?? {};
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Redux Selectors
  const userData = useAppSelector(getUserData);
  const { workspaceRoles } = userData || {};
  const isAdmin = workspaceRoles?.[0] === 'adm';

  // State
  const [menuOptionsOpen, setMenuOptionsOpen] = useState(false);
  const [headerTabs, setHeaderTabs] = useState(HEADER_TAB_CONFIG);
  const [selectedHeaderOptionId, setSelectedHeaderOptionId] =
    useState<CampaignTabOptions>(CampaignTabOptions.CUSTOMERS);

  // Permissions
  const campaignPublishPermitted = useGetIsUserPermitted(['campaign_publish']);
  const campaignWritePermitted = useGetIsUserPermitted(['campaign_write']);
  const campaignWrite = campaignWritePermitted;

  // API Hooks
  const { fetchCampaignByIdApiCall, campaignDetails } = useCampaignDetails(
    campaignId,
    selectedHeaderOptionId,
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

  // Effects
  useEffect(() => {
    if (fromScreen === ZONOAPPROUTES.THREAD_SCREEN) {
      setSelectedHeaderOptionId(CampaignTabOptions.DETAILS);
      const updatedTabs = headerTabs.map((tab) => ({
        ...tab,
        isSelected: tab.id === CampaignTabOptions.DETAILS,
      }));
      setHeaderTabs(updatedTabs);
    }
  }, [fromScreen]);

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
          }),
        );
        dispatch(
          clearMobileAppliedFiltersByScreen({
            screen: MobileSiftScreen.CAMPAIGN_CUSTOMERS,
          }),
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
          }),
        );
        dispatch(
          clearMobileAppliedFiltersByScreen({
            screen: MobileSiftScreen.CAMPAIGN_PRODUCTS,
          }),
        );
      };
    }, []),
  );

  // Handlers
  const handleGoBack = useCallback(() => {
    if (fromScreen === ZONOAPPROUTES.CAMPAIGN_STATUS_SCREEN) {
      //@ts-ignore
      navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
        screen: ZONOAPPROUTES.HOME_SCREEN,
      });
    } else {
      navigation.canGoBack() && navigation.goBack();
    }
  }, [fromScreen]);

  const handleMenuToggle = useCallback(() => {
    setMenuOptionsOpen((prev) => !prev);
  }, []);

  const onHeaderSelectionTabPress = useCallback((item: SelectedTabData) => {
    setSelectedHeaderOptionId(item.id as CampaignTabOptions);
    setHeaderTabs((prevTabs) =>
      prevTabs.map((tab) => ({
        ...tab,
        isSelected: tab.id === item.id,
      })),
    );
  }, []);

  const onCampaignPublishPress = useCallback(() => {
    if (isLockedCustomer) {
      showLockedCustomerMsg();
    } else {
      onSendCampaign();
    }
  }, [isLockedCustomer]);

  // Memoized values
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
                  : fromPromotionsteps,
              ),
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
    [campaignId, fromScreen],
  );

  const subHeaderText = useMemo(
    () =>
      campaignDetails?.isLoading
        ? '....'
        : moment(campaignDetails.data?.createdDate).format(
            'MMMM D, YYYY h:mm A',
          ),
    [campaignDetails],
  );

  const tabViews = useMemo(
    () => ({
      [CampaignTabOptions.CUSTOMERS]: (
        <CampaignCustomerView
          key="customers"
          totalCustomer={Number(campaignDetails?.data?.customerCount)}
          campaignCustomerData={campaignCustomerData}
          pageNo={customerPageNo}
          handleEndReached={handleCustomerEndReached}
          isLoading={customerConfig?.loading}
          isPaging={customerConfig?.paginatedLoading}
        />
      ),
      [CampaignTabOptions.PRODUCTS]: (
        <CampaignProductsView
          key="products"
          productVariantsData={productVariantsData}
          pageNo={productPageNo}
          productCount={productCount}
          isLoading={productConfig?.loading}
          isPaging={productConfig?.paginatedLoading}
          handleEndReached={handleProductEndReached}
        />
      ),
      [CampaignTabOptions.DETAILS]: (
        <CampaignDetailsView
          key="details"
          isAdmin={isAdmin}
          campaignPublishAllowed={campaignPublishPermitted}
          campaignDetails={campaignDetails}
          showLoader={allSendCampaignApiLoading}
          onCampaignPublishPress={onCampaignPublishPress}
        />
      ),
    }),
    [
      campaignDetails,
      campaignCustomerData,
      customerPageNo,
      customerConfig,
      productVariantsData,
      productPageNo,
      productCount,
      productConfig,
      allSendCampaignApiLoading,
    ],
  );

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].cloudedPearl }]}
    >
      <TopHeader
        headerText={startCase(camelCase(Strings.CAMPAIGN_DETAILS))}
        onGoBack={handleGoBack}
        subHeaderText={subHeaderText}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.8}
        // onMenuOptionClick={campaignWrite && handleMenuToggle}
      />
      <SelectionTabs
        selectionTabs={headerTabs as SelectedTabData[]}
        onSelectedTabPress={onHeaderSelectionTabPress}
      />
      {tabViews[selectedHeaderOptionId]}

      <CampaignMenuModal
        menuOptionsOpen={menuOptionsOpen}
        onRequestClose={handleMenuToggle}
        menuOptionsData={menuOptionsData}
      />
    </ScreenWrapper>
  );
};
