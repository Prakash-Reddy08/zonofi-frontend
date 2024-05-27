import React from 'react';
import {
  Image,
  LayoutChangeEvent,
  ScrollView,
  StatusBar,
  Text,
  View,
  FlatList,
  useWindowDimensions,
} from 'react-native';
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
  WorkspaceProfile,
  UpgradeToProCard,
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
  useLazyGetDocumentsQuery,
} from '@zonofi/seller-rtk-store';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { DrawerActions } from '@react-navigation/native';
import { Skeleton } from '@rneui/themed';
import { TouchableOpacity } from 'react-native-gesture-handler';

const IMAGE_DIMENTION = ACTUAL_WIDTH * 0.8;

export const ZonoDistributorHomeScreen: React.FC<
  ZonoDistributorBottomNavigationStackNavProps<'ZonoDistributorHomeScreen'>
> = ({ navigation, route }) => {
  const [fetchCampaigns, campaignsRes] = useLazyGetCumulativeCampaignsQuery();
  const [fetchAllProducts, allProductsRes] = useGetAllProductsMutation();
  const [getPrincipalProfile] = useLazyGetDocumentsQuery();
  const { width } = useWindowDimensions();
  const flatListRef = React.useRef(null);
  const scrollInterval = React.useRef(null);
  const scrollIndex = React.useRef(0);
  const [currentIndex, setCurrentIndex] = React.useState(0);

  const linkedWorkspaces = useAppSelector(getLinkedWorkspaces);
  const [workspacesProfile, setWorkspacesProfile] = React.useState<
    WorkspaceProfile[]
  >([]);
  const workspaceName = useAppSelector(getWorkspace)?.spaceName || '';
  const linkedWorkSpaces = getLinkedWorkspaces(store.getState());
  const workspaceId = useAppSelector(getWorkspaceId);
  const userName = useAppSelector(getUserData)?.firstName;
  const campaigns = useAppSelector(getCampaigns);
  const [imageContainerHeight, setImageContainerHeight] =
    React.useState<number>(IMAGE_DIMENTION);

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

  const handleImageLayout = (event: LayoutChangeEvent) => {
    const { height } = event.nativeEvent.layout;

    setImageContainerHeight(height);
  };

  React.useEffect(() => {
    fetchCampaigns({
      workspaceId,
    });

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

    Promise.all(
      linkedWorkSpaces.map(({ principalWorkspaceId }) =>
        getPrincipalProfile({
          sequenceNo: '1',
          subType: 'passport_photo',
          entityId: principalWorkspaceId,
          workspaceId: principalWorkspaceId,
          documentType: 'customer',
        })
      )
    ).then((allRes) => {
      const profileResp = allRes.map((res) => ({
        url: res.data?.[0]?.url,
        workspaceId: res.originalArgs.workspaceId,
      }));

      setWorkspacesProfile(profileResp);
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

    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      screen: ZONOAPPROUTES.HOME_SCREEN,
    });
  };

  React.useEffect(() => {
    if (campaignsRes.isSuccess) {
      const allCampaigns = [];
      linkedWorkspaces?.forEach((currWorkpace) => {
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
    if (
      !campaignsRes.isError &&
      !campaignsRes.isFetching &&
      campaigns.length > 1
    ) {
      scrollInterval.current = setInterval(() => {
        scrollIndex.current = (scrollIndex.current + 1) % campaigns.length;
        flatListRef.current.scrollToIndex({
          index: scrollIndex.current,
          animated: true,
        });
      }, 3000);

      return () => clearInterval(scrollInterval.current);
    }
  }, [campaignsRes, campaigns]);

  const renderDots = () => (
    <View
      style={[
        globalStyles.posAbsolute,
        globalStyles.width100,
        globalStyles.flexColAlCenterJcCenter,
        globalStyles.posBottom12,
      ]}
    >
      <View style={[globalStyles.flexRow]}>
        {campaigns.map((_, index) => (
          <View
            key={index}
            style={[
              globalStyles.dotStyle,
              {
                width: currentIndex === index ? 18 : 7,
                backgroundColor:
                  currentIndex === index
                    ? colors['lightTheme'].white
                    : colors['lightTheme'].slategray,
              },
            ]}
          />
        ))}
      </View>
    </View>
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
          handlePresentModalPress();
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
      >
        {isShowCampaign && (
          <View
            style={[globalStyles.flex1, globalStyles.flexRowAlCenterJcCenter]}
          >
            <FlatList
              ref={flatListRef}
              horizontal
              bounces={false}
              pagingEnabled
              data={
                campaignsRes.isError || campaignsRes.isFetching
                  ? Array(2).fill(0)
                  : campaigns
              }
              keyExtractor={(item, index) => index.toString()}
              showsHorizontalScrollIndicator={false}
              renderItem={({ item: campaign, index }) => (
                <View
                  style={[
                    globalStyles.alCentJcCenter,
                    {
                      width: width - 47,
                      height: imageContainerHeight,
                    },
                  ]}
                >
                  <TouchableOpacity
                    key={index}
                    activeOpacity={1}
                    onPress={() => {
                      handleCampaign(campaign);
                    }}
                    disabled={
                      campaignsRes.isError || campaignsRes.isFetching
                        ? true
                        : false
                    }
                    style={globalStyles.swiperStyle}
                  >
                    {campaignsRes.isError || campaignsRes.isFetching ? (
                      <Skeleton
                        key={index}
                        width={IMAGE_DIMENTION}
                        height={imageContainerHeight}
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
                    ) : (
                      <Image
                        onLayout={handleImageLayout}
                        key={index}
                        source={{ uri: campaign.imgUrl }}
                        style={[
                          {
                            borderRadius: 4,
                            width: IMAGE_DIMENTION,
                            aspectRatio: 17 / 14,
                          },
                        ]}
                        resizeMode="contain"
                      />
                    )}
                  </TouchableOpacity>
                </View>
              )}
              onScroll={(e) => {
                const contentOffsetX = e.nativeEvent.contentOffset.x;
                const currentIndex = Math.round(
                  contentOffsetX / IMAGE_DIMENTION
                );
                setCurrentIndex(currentIndex);
              }}
            />
            {!campaignsRes.isError && !campaignsRes.isFetching && renderDots()}
          </View>
        )}

        {isShowProducts && (
          <>
            <Text
              style={[
                globalStyles.mH16,
                isShowCampaign && globalStyles.mT32,
                globalStyles.ttHovesBold10,
                globalStyles.lineHeight18,
                globalStyles.letterSpaceOneAndtwoTenth,
                {
                  color: colors['lightTheme'].primaryTextBlack,
                },
              ]}
            >
              {Strings.NEW_PRODUCTS_LAUNCH}
            </Text>
            <ScrollView
              horizontal
              style={[globalStyles.p16]}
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
                    <NewProductCard
                      key={index}
                      product={product}
                      allWorkspacesProfile={workspacesProfile}
                    />
                  ))}
            </ScrollView>
          </>
        )}
        <UpgradeToProCard />
      </ScrollView>
      <FeedsModal
        ref={bottomSheetModalRef}
        entityTypes={[EntityType.Order, EntityType.Claim]}
      />
    </>
  );
};
