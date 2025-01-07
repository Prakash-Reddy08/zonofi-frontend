import React from 'react';
import {
  AsyncStorageKeys,
  CampaignCarouselWidget,
  colors,
  CreateCampaignCard,
  globalStyles,
  NewProductsWidget,
  storeDataInAsyncStorage,
  Strings,
  Text,
  UpgradeToProCard,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import {
  dispatch,
  getCampaigns,
  getWorkspace,
  store,
  useAppSelector,
  useGetAllProductsMutation,
  useLazyGetCumulativeCampaignsQuery,
  updateCampaigns,
  CumulativeCampaignDetails,
  getUserData,
} from '@zonofi/seller-rtk-store';
import { useNavigation } from '@react-navigation/native';

export const DistributorHome: React.FC = () => {
  const userData = useAppSelector(getUserData);
  const { workspaceRoles } = userData || {};
  const isAdmin = workspaceRoles?.[0] === 'adm';

  const workspace = getWorkspace(store.getState());
  const workspaceId = workspace?.id;
  const linkedWorkSpaces = workspace?.principal;
  const principalWorkspaceId = linkedWorkSpaces?.[0]?.principalWorkspaceId;
  const [fetchCampaigns, campaignsRes] = useLazyGetCumulativeCampaignsQuery();
  const [fetchAllProducts, allProductsRes] = useGetAllProductsMutation();
  const campaigns = useAppSelector(getCampaigns);
  const navigation = useNavigation();

  const isShowCampaign = React.useMemo(
    () =>
      campaignsRes.isFetching ||
      (campaignsRes.isSuccess && campaigns?.length > 0),
    [campaignsRes, campaigns]
  );

  const isShowProducts = React.useMemo(
    () =>
      allProductsRes.isLoading ||
      (allProductsRes.isSuccess && allProductsRes.data?.products?.length > 0),
    [allProductsRes]
  );

  React.useEffect(() => {
    if (campaignsRes.isSuccess) {
      const allCampaigns: CumulativeCampaignDetails[] = [];
      linkedWorkSpaces?.forEach((currWorkpace) => {
        const foundCampaign =
          campaignsRes.data?.[currWorkpace.principalWorkspaceId];
        if (foundCampaign) {
          const tempCampaigns = foundCampaign?.map((campaign) => ({
            imgUrl: campaign?.imageUrl,
            ...currWorkpace,
          }));
          allCampaigns.push(...tempCampaigns);
        }
      });
      dispatch(updateCampaigns(allCampaigns));
    }
  }, [campaignsRes]);

  React.useEffect(() => {
    // hide intro screen
    storeDataInAsyncStorage('true', AsyncStorageKeys.HIDEINTROSCREENS);

    // fetch camgaigns banner
    fetchCampaigns({
      workspaceId,
    });

    // newly launch products
    fetchAllProducts({
      workspaceId: principalWorkspaceId,
      params: {
        pageNo: 1,
        pageSize: 20,
        sellerWorkspaceId: principalWorkspaceId,
      },
      body: {
        searchKey: '',
        skuCode: '',
        sortDirection: 'ASC',
        sortBy: '',
        inventoryFilter: '',
        stockFilter: '',
        divisionIds: [],
        cfaIds: [],
        statusFilter: '',
        collectionIds: [],
        excludeSummary: true,
      },
    });
  }, []);

  const onCreateCampaignPress = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.BUYER_TO_SELLER_STACK, {
      screen: ZONOAPPROUTES.BEGIN_CAMPAIGN_SCREEN,
    });
  };

  return (
    <React.Fragment>
      {/* {isAdmin && (
        <CreateCampaignCard onCreateCampaignPress={onCreateCampaignPress} />
      )} */}
      <CampaignCarouselWidget
        isLoading={campaignsRes.isError || campaignsRes.isFetching}
        isShowCampaign={isShowCampaign}
      />
      {isShowProducts && (
        <Text
          style={[
            globalStyles.mH16,
            isShowCampaign && globalStyles.mT24,
            globalStyles.ttHovesBold10,
            globalStyles.lineHeight18,
            globalStyles.letterSpaceOneAndtwoTenth,
            { color: colors['lightTheme'].primaryTextBlack },
          ]}
        >
          {Strings.NEW_PRODUCTS_LAUNCH}
        </Text>
      )}
      <NewProductsWidget
        isShowProducts={isShowProducts}
        isLoading={allProductsRes.isLoading}
        data={allProductsRes.data?.products || []}
      />
      <UpgradeToProCard />
    </React.Fragment>
  );
};
