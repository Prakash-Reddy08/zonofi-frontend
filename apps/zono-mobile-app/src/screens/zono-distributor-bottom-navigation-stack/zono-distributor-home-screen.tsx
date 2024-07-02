import React, { useState } from 'react';
import { ScrollView, StatusBar, Text, View } from 'react-native';
import { ZonoDistributorBottomNavigationStackNavProps } from '../../navigation';
import {
  ACTUAL_WIDTH,
  FeedsModal,
  NewProductCard,
  ZONOAPPROUTES,
  TopHeader,
  colors,
  getFormattedName,
  globalStyles,
  Strings,
  UpgradeToProCard,
  HomeCarousal,
  CarouselItem,
  storeDataInAsyncStorage,
  AsyncStorageKeys,
  useMemberInvite,
  MemberInviteModal,
} from '@zonofi/zono-app';
import {
  EntityType,
  dispatch,
  getLinkedWorkspaces,
  getUserData,
  getWorkspace,
  getWorkspaceId,
  updateSelectedPrincipal,
  useAppSelector,
  useLazyGetCumulativeCampaignsQuery,
  getCampaigns,
  updateCampaigns,
  CumulativeCampaignDetails,
  useGetAllProductsMutation,
  store,
  getChannelMemberInvite,
  getSelectedPrincipalAccount,
} from '@zonofi/seller-rtk-store';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { DrawerActions } from '@react-navigation/native';
import { Skeleton } from '@rneui/themed';
import { isEmpty } from 'lodash';

const IMAGE_DIMENTION = ACTUAL_WIDTH * 0.8;

export const ZonoDistributorHomeScreen: React.FC<
  ZonoDistributorBottomNavigationStackNavProps<'ZonoDistributorHomeScreen'>
> = ({ navigation, route }) => {
  const [fetchCampaigns, campaignsRes] = useLazyGetCumulativeCampaignsQuery();
  const [fetchAllProducts, allProductsRes] = useGetAllProductsMutation();
  const workspaceName = useAppSelector(getWorkspace)?.spaceName || '';
  const linkedWorkSpaces = getLinkedWorkspaces(store.getState());
  const workspaceId = useAppSelector(getWorkspaceId);
  const userName = useAppSelector(getUserData)?.firstName;
  const campaigns = useAppSelector(getCampaigns);
  const channelMemberInviteUrl = useAppSelector(getChannelMemberInvite);
  const [paginationIndex, setPaginationIndex] = useState(1);

  const memberInviteWecomeRef = React.useRef<BottomSheetModal>(null);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const sellerWorkspaceId =
    selectedPrincipal?.principalWorkspaceId || workspaceId;

  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const handlePresentModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);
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
    // hide intro screen
    storeDataInAsyncStorage('true', AsyncStorageKeys.HIDEINTROSCREENS);

    // fetch camgaigns banner
    fetchCampaigns({
      workspaceId,
    });

    // newly launch products
    fetchAllProducts({
      workspaceId: linkedWorkSpaces?.[0]?.principalWorkspaceId,
      params: {
        pageNo: 1,
        pageSize: 20,
        sellerWorkspaceId: linkedWorkSpaces?.[0]?.principalWorkspaceId,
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

  const handleCampaign = (campaign: CumulativeCampaignDetails) => {
    dispatch(
      updateSelectedPrincipal({
        customerName: campaign.spaceName,
        id: campaign?.id,
        inviteId: campaign?.inviteId,
        principalWorkspaceId: campaign?.principalWorkspaceId,
        spaceName: campaign?.spaceName,
        workspaceId: campaign?.clientWorkspaceId,
        profilePic: campaign?.profilePic,
        customerCode: campaign?.customerCode,
      })
    );
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      screen: ZONOAPPROUTES.HOME_SCREEN,
    });
  };

  React.useEffect(() => {
    if (campaignsRes.isSuccess) {
      const allCampaigns = [];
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

  const RenderItem = ({ campaign, index }) => {
    return (
      <View style={[globalStyles.flex1, globalStyles.mL4per]}>
        <CarouselItem
          isLoading={campaignsRes.isError || campaignsRes.isFetching}
          key={index}
          index={index}
          img={{ uri: campaign.imgUrl }}
          handleCampaign={() => handleCampaign(campaign)}
        />
      </View>
    );
  };

  const { acceptInviteResponse, getChannelNameResponse, handleInviteAccept } =
    useMemberInvite(
      memberInviteWecomeRef,
      !isEmpty(channelMemberInviteUrl?.channelId)
        ? channelMemberInviteUrl?.channelId
        : '',
      selectedPrincipal?.inviteId,
      workspaceId,
      sellerWorkspaceId,
      false,
      selectedPrincipal?.principalWorkspaceId
    );

  return (
    <>
      <TopHeader
        headerText={userName}
        subHeaderText={getFormattedName(workspaceName)}
        onOpenMenuDrawer={() => {
          navigation?.dispatch(DrawerActions?.toggleDrawer());
        }}
        onNavigateToFeeds={() => {
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
            screen: ZONOAPPROUTES.FEEDS_SCREEN,
          });
        }}
      />
      <StatusBar translucent backgroundColor={'transparent'} />
      <ScrollView
        style={[
          globalStyles.flex1,
          {
            marginBottom: route?.params?.bottomInsets
              ? route?.params?.bottomInsets + 10
              : 80,
            backgroundColor: colors['lightTheme'].background,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {isShowCampaign && (
          <View style={[globalStyles.flex1, globalStyles.mT14]}>
            <HomeCarousal
              dataItem={
                campaignsRes.isError || campaignsRes.isFetching
                  ? Array(2).fill(0)
                  : campaigns
              }
              renderItem={({ item: campaign, index }) => (
                <RenderItem campaign={campaign} index={index} />
              )}
              onSnapToItem={(index) => setPaginationIndex(index)}
              currentIndex={paginationIndex}
              requirePagination={
                !campaignsRes.isError && !campaignsRes.isFetching
              }
              paginationStyle={[globalStyles.homePageStyle]}
            />
          </View>
        )}

        {isShowProducts && (
          <>
            <Text
              style={[
                globalStyles.mH16,
                isShowCampaign && globalStyles.mT24,
                globalStyles.ttHovesBold10,
                globalStyles.lineHeight18,
                globalStyles.letterSpaceOneAndtwoTenth,
                globalStyles.mB14,
                {
                  color: colors['lightTheme'].primaryTextBlack,
                },
              ]}
            >
              {Strings.NEW_PRODUCTS_LAUNCH}
            </Text>
            <ScrollView
              horizontal
              style={[globalStyles.pH16]}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 12, paddingRight: 25 }}
            >
              {allProductsRes.isLoading
                ? Array(5)
                    .fill(0)
                    .map((_, index) => (
                      <Skeleton
                        key={index}
                        width={IMAGE_DIMENTION * 0.4}
                        height={IMAGE_DIMENTION * 0.5}
                        style={[
                          globalStyles.borderRd16,
                          {
                            backgroundColor: colors['lightTheme'].grey25Opacity,
                          },
                        ]}
                        skeletonStyle={{
                          backgroundColor: colors['lightTheme'].grey50Opacity,
                        }}
                      />
                    ))
                : allProductsRes.data?.products?.map((product, index) => (
                    <NewProductCard key={index} product={product} />
                  ))}
            </ScrollView>
          </>
        )}
        <UpgradeToProCard />
      </ScrollView>
      <FeedsModal
        ref={bottomSheetModalRef}
        entityTypes={[EntityType.Order, EntityType.Claim]}
        navigation={navigation}
      />
      <MemberInviteModal
        ref={memberInviteWecomeRef}
        channelName={getChannelNameResponse?.data?.channelName}
        isLoading={acceptInviteResponse.isLoading}
        onClose={() => memberInviteWecomeRef.current?.close()}
        handleInviteAccept={handleInviteAccept}
      />
    </>
  );
};
