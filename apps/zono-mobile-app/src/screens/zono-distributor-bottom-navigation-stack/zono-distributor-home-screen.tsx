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
  SVGS,
  ZONOAPPROUTES,
  TopHeader,
  colors,
  fonts,
  getFormattedName,
  globalStyles,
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
  Product,
  useGetAllProductsMutation,
  store,
  useLazyGetDocumentsQuery,
} from '@zonofi/seller-rtk-store';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import LinearGradient from 'react-native-linear-gradient';
import { DrawerActions } from '@react-navigation/native';
import { Skeleton } from '@rneui/themed';
import { TouchableOpacity } from 'react-native-gesture-handler';

const IMAGE_DIMENTION = ACTUAL_WIDTH * 0.8;

export const ZonoDistributorHomeScreen: React.FC<
  ZonoDistributorBottomNavigationStackNavProps<'ZonoDistributorHomeScreen'>
> = ({ navigation, route }) => {
  const [fetchCampaigns, campaignsRes] = useLazyGetCumulativeCampaignsQuery();
  const [fetchAllProducts, allProductsRes] = useGetAllProductsMutation();
  const [getPrincipalProfile, principalProfileResponse] =
    useLazyGetDocumentsQuery();
  const { width } = useWindowDimensions();
  const flatListRef = React.useRef(null);
  const scrollInterval = React.useRef(null);
  const scrollIndex = React.useRef(0);
  const [currentIndex, setCurrentIndex] = React.useState(0);

  const linkedWorkspaces = useAppSelector(getLinkedWorkspaces);
  const [products, setProducts] = React.useState<Product[]>();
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
    [allProductsRes, products]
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
                isShowCampaign && globalStyles.mT16,
                fonts.ttHovesDemiBold,
                {
                  color: colors['lightTheme'].primaryTextBlack,
                  lineHeight: 18,
                  letterSpacing: 1.2,
                  fontSize: 10,
                },
              ]}
            >
              NEW PRODUCTS LAUNCH
            </Text>
            <ScrollView
              horizontal
              style={{ padding: 16 }}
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
        <LinearGradient
          colors={['#FFE0E0', '#E27B7B']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[
            globalStyles.m16,
            {
              borderRadius: 16,
              padding: 2,
            },
          ]}
        >
          <View
            style={[
              globalStyles.p21,
              globalStyles.pH20,
              globalStyles.borderRd16,
              {
                backgroundColor: '#F9D8FF',
              },
            ]}
          >
            <View style={{ position: 'absolute', top: 38, left: 200 }}>
              <SVGS.Crown />
            </View>
            <View style={{ position: 'absolute', top: 0, right: 0 }}>
              <SVGS.Zotok />
            </View>
            <View>
              <Text
                style={[
                  fonts.ttHovesDemiBold,
                  { fontSize: 18, color: '#231F20' },
                ]}
              >
                Upgrade
              </Text>
              <View style={[globalStyles.flexRow]}>
                <Text
                  style={[
                    fonts.ttHovesDemiBold,
                    globalStyles.pV4,
                    { fontSize: 18, color: '#231F20' },
                  ]}
                >
                  your account to
                </Text>
                <Text
                  style={[
                    globalStyles.pH7,
                    globalStyles.pV2,
                    globalStyles.borderRd8,
                    globalStyles.textAlignCenter,
                    globalStyles.mL2,
                    globalStyles.ttHovesExtraBold20,
                    {
                      backgroundColor: colors['lightTheme'].paleLime,
                      color: '#231F20',
                    },
                  ]}
                >
                  Pro
                </Text>
              </View>
            </View>
            <View style={{ paddingTop: 8 }}>
              {[
                '+ 25k messages a month',
                '+ Download files enabled',
                '+ Payments & campaign management',
              ].map((text) => (
                <Text
                  style={[
                    fonts.ttHovesMedium,
                    { fontSize: 12, color: '#231F20', paddingTop: 2 },
                  ]}
                >
                  {text}
                </Text>
              ))}
            </View>
          </View>
        </LinearGradient>
      </ScrollView>
      <FeedsModal
        ref={bottomSheetModalRef}
        entityTypes={[EntityType.Order, EntityType.Claim]}
      />
    </>
  );
};
