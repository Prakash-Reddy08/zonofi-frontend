import React, { useEffect, useRef, useState } from 'react';
import {
  ScrollView,
  StatusBar,
  Text,
  View,
  TouchableOpacity,
  ViewToken,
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
} from '@zonofi/seller-rtk-store';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import LinearGradient from 'react-native-linear-gradient';
import { DrawerActions } from '@react-navigation/native';
import { Skeleton } from '@rneui/themed';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedRef,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withTiming,
  scrollTo,
} from 'react-native-reanimated';

const IMAGE_DIMENTION = ACTUAL_WIDTH * 0.8;

export const ZonoDistributorHomeScreen: React.FC<
  ZonoDistributorBottomNavigationStackNavProps<'ZonoDistributorHomeScreen'>
> = ({ navigation, route }) => {
  const [fetchCampaigns, campaignsRes] = useLazyGetCumulativeCampaignsQuery();
  const [fetchAllProducts, allProductsRes] = useGetAllProductsMutation();

  const linkedWorkspaces = useAppSelector(getLinkedWorkspaces);
  const [products, setProducts] = React.useState<Product[]>();
  const workspaceName = useAppSelector(getWorkspace)?.spaceName || '';
  const linkedWorkSpaces = getLinkedWorkspaces(store.getState());
  const workspaceId = useAppSelector(getWorkspaceId);
  const userName = useAppSelector(getUserData)?.firstName;
  const campaigns = useAppSelector(getCampaigns);

  const [paginationIndex, setPaginationIndex] = useState(1);
  const [data, setData] = useState([]);
  const x = useSharedValue(0);
  const ref = useAnimatedRef<Animated.FlatList<any>>();
  const interval = useRef<NodeJS.Timeout>();
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const offSet = useSharedValue(0);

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

  useEffect(() => {
    setData(
      campaignsRes.isError || campaignsRes.isFetching
        ? Array(2).fill(0)
        : campaigns
    );
  }, [campaignsRes.isError, campaignsRes.isFetching, campaigns]);

  const RenderItem = ({ campaign, index }) => {
    const animatedStyle = useAnimatedStyle(() => {
      const opacityStyle = interpolate(
        x.value,
        [
          (index - 1) * ACTUAL_WIDTH,
          index * ACTUAL_WIDTH,
          (index + 1) * ACTUAL_WIDTH,
        ],
        [0, 1, 0],
        Extrapolation.CLAMP
      );
      return {
        opacity: withTiming(opacityStyle, { duration: 200 }),
      };
    });

    return (
      <View style={[globalStyles.alCentJcCenter, { width: ACTUAL_WIDTH }]}>
        <TouchableOpacity
          key={index}
          activeOpacity={1}
          onPress={() => handleCampaign(campaign)}
          disabled={campaignsRes.isError || campaignsRes.isFetching}
        >
          {campaignsRes.isError || campaignsRes.isFetching ? (
            <Skeleton
              key={index}
              width={ACTUAL_WIDTH - 25}
              height={(ACTUAL_WIDTH * 3) / 5}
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
            <Animated.Image
              key={index}
              source={{ uri: campaign.imgUrl }}
              style={[
                {
                  borderRadius: 16,
                  width: ACTUAL_WIDTH - 25,
                  aspectRatio: 5 / 3,
                  resizeMode: 'stretch',
                },
                animatedStyle,
              ]}
            />
          )}
        </TouchableOpacity>
      </View>
    );
  };

  const Pagination = ({ currentIndex }) => {
    return (
      <View style={[globalStyles.dotViewStyle]}>
        {campaigns.map((_, index) => {
          return (
            <View
              key={index}
              style={
                currentIndex == index
                  ? [globalStyles.activeDot]
                  : [globalStyles.inactiveDot]
              }
            />
          );
        })}
      </View>
    );
  };

  const viewabilityConfig = {
    itemVisiblePercentThreshold: 50,
  };

  const onViewableItemsChanged = ({
    viewableItems,
  }: {
    viewableItems: ViewToken[];
  }) => {
    if (
      viewableItems.length > 0 &&
      viewableItems[0].index !== undefined &&
      viewableItems[0].index !== null
    ) {
      setPaginationIndex(viewableItems[0].index % campaigns.length);
    }
  };

  const viewabilityConfigCallbackPairs = useRef([
    { viewabilityConfig, onViewableItemsChanged },
  ]);

  const loadMoreData = () => {
    setData([...data, ...campaigns]);
  };

  const onScroll = useAnimatedScrollHandler({
    onScroll: (e) => {
      x.value = e.contentOffset.x;
    },
    onMomentumEnd: (e) => {
      offSet.value = e.contentOffset.x;
    },
  });

  useDerivedValue(() => {
    scrollTo(ref, offSet.value, 0, true);
  });

  useEffect(() => {
    if (isAutoPlay) {
      interval.current = setInterval(() => {
        offSet.value = offSet.value + ACTUAL_WIDTH;
      }, 3000);
    } else {
      clearInterval(interval.current);
    }

    return () => {
      clearInterval(interval.current);
    };
  }, [isAutoPlay, offSet, ACTUAL_WIDTH]);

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
        showsVerticalScrollIndicator={false}
      >
        {isShowCampaign && (
          <>
            <View
              style={[globalStyles.flex1, globalStyles.flexRowAlCenterJcCenter]}
            >
              <Animated.FlatList
                ref={ref}
                onScrollBeginDrag={() => {
                  setIsAutoPlay(false);
                }}
                onScrollEndDrag={() => {
                  setIsAutoPlay(true);
                }}
                horizontal
                bounces={false}
                pagingEnabled
                data={data}
                style={{ flexGrow: 0 }}
                keyExtractor={(item, index) =>
                  `${item?.id || 'campaign'}-${index}`
                }
                showsHorizontalScrollIndicator={false}
                renderItem={({ item: campaign, index }) => (
                  <RenderItem campaign={campaign} index={index} />
                )}
                scrollEventThrottle={16}
                viewabilityConfigCallbackPairs={
                  viewabilityConfigCallbackPairs.current
                }
                onEndReachedThreshold={0.5}
                onEndReached={loadMoreData}
                onScroll={onScroll}
              />
            </View>
            {!campaignsRes.isError && !campaignsRes.isFetching && (
              <Pagination currentIndex={paginationIndex} />
            )}
          </>
        )}

        {isShowProducts && (
          <>
            <Text
              style={[
                globalStyles.mH16,
                isShowCampaign && globalStyles.mT16,
                fonts.ttHovesDemiBold,
                {
                  color: '#091E42',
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
                      backgroundColor: '#E7FFAF',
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
