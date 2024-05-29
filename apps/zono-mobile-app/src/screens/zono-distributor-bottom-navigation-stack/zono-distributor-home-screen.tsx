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
  const [getPrincipalProfile] = useLazyGetDocumentsQuery();

  const linkedWorkspaces = useAppSelector(getLinkedWorkspaces);
  const [workspacesProfile, setWorkspacesProfile] = React.useState<
    WorkspaceProfile[]
  >([]);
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
    [allProductsRes]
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
                isShowCampaign && globalStyles.mT24,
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
