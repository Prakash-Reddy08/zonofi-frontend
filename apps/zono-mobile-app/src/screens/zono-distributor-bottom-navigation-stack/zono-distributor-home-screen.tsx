import React from 'react';
import {
  Image,
  LayoutChangeEvent,
  ScrollView,
  StatusBar,
  Text,
  View,
} from 'react-native';
import { ZonoDistributorBottomNavigationStackNavProps } from '../../navigation';
import {
  ACTUAL_WIDTH,
  CumulativeProductDetails,
  FeedsModal,
  NewProductCard,
  SVGS,
  ZONOAPPROUTES,
  ZonoDistributorHomeScreenHeader,
  colors,
  fonts,
  getFormattedName,
  globalStyles,
} from '@zonofi/zono-app';
import {
  EntityType,
  PoListOrderResponse,
  dispatch,
  getLinkedWorkspaces,
  getUserData,
  getWorkspace,
  getWorkspaceId,
  updateSelectedPrincipal,
  useAppSelector,
  useLazyGetCumulativeCampaignsQuery,
  useLazyGetCumulativeProductsQuery,
  getCampaigns,
  updateCampaigns,
  CumulativeCampaignDetails,
} from '@zonofi/seller-rtk-store';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import LinearGradient from 'react-native-linear-gradient';
import { DrawerActions } from '@react-navigation/native';
import { Skeleton } from '@rneui/themed';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { shuffle } from 'lodash';

const IMAGE_DIMENTION = ACTUAL_WIDTH * 0.8;

export const ZonoDistributorHomeScreen: React.FC<
  ZonoDistributorBottomNavigationStackNavProps<'ZonoDistributorHomeScreen'>
> = ({ navigation, route }) => {
  const [fetchCampaigns, campaignsRes] = useLazyGetCumulativeCampaignsQuery();
  const [fetchProducts, productsRes] = useLazyGetCumulativeProductsQuery();
  const linkedWorkspaces = useAppSelector(getLinkedWorkspaces);
  const [products, setProducts] = React.useState<CumulativeProductDetails[]>();
  const workspaceName = useAppSelector(getWorkspace)?.spaceName || '';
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
      campaignsRes.isFetching ||
      (productsRes.isSuccess && products?.length > 0),
    [productsRes, products]
  );

  const handleImageLayout = (event: LayoutChangeEvent) => {
    const { height } = event.nativeEvent.layout;

    setImageContainerHeight(height);
  };

  React.useEffect(() => {
    fetchCampaigns({
      workspaceId,
    });

    fetchProducts({
      workspaceId,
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
      linkedWorkspaces.forEach((currWorkpace) => {
        const foundCampaign =
          campaignsRes.data[currWorkpace.principalWorkspaceId];
        if (foundCampaign) {
          const tempCampaigns = foundCampaign[
            currWorkpace.principalWorkspaceId
          ]?.map((campaign) => ({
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
    if (productsRes.isSuccess) {
      console.log('productsRes => ', productsRes);
      let allProducts = [];
      productsRes.data?.principals?.forEach((principal) => {
        const foundPrincipal = linkedWorkspaces?.find(
          (linkedPrincipal) =>
            linkedPrincipal.principalWorkspaceId === principal.sellerworkspaceId
        );

        if (foundPrincipal) {
          const tempProducts = principal.products.map((product) => ({
            ...product,
            ...foundPrincipal,
          }));
          allProducts.push(...tempProducts);
        }
      });

      setProducts(allProducts);
    }
  }, [productsRes]);

  return (
    <>
      <ZonoDistributorHomeScreenHeader
        headerText={userName}
        subHeaderText={getFormattedName(workspaceName)}
        onOpenMenuDrawer={() => {
          navigation?.dispatch(DrawerActions?.toggleDrawer());
        }}
        navigateToFeeds={() => {
          handlePresentModalPress();
        }}
      />
      <StatusBar backgroundColor={colors['lightTheme'].white} />
      <ScrollView
        style={[
          globalStyles.flex1,
          {
            marginBottom: route?.params?.bottomInsets
              ? route?.params?.bottomInsets + 10
              : 80,
          },
        ]}
      >
        {isShowCampaign && (
          <View style={{ height: imageContainerHeight + 30 }}>
            <ScrollView
              horizontal
              style={[
                {
                  padding: 16,
                },
              ]}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 12, paddingRight: 26 }}
            >
              {campaignsRes.isError || campaignsRes.isFetching
                ? Array(2)
                    .fill(0)
                    .map((_, index) => (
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
                    ))
                : campaigns?.map((campaign, index) => (
                    <TouchableOpacity
                      key={index}
                      activeOpacity={1}
                      onPress={() => {
                        handleCampaign(campaign);
                      }}
                    >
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
                    </TouchableOpacity>
                  ))}
            </ScrollView>
          </View>
        )}
        {isShowProducts && (
          <>
            <Text
              style={[
                globalStyles.mH16,
                !isShowCampaign && globalStyles.mT16,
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
              {productsRes.isFetching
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
                : products?.map((product, index) => (
                    <NewProductCard key={index} {...product} />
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
                    fonts.ttHovesExtraBold,
                    globalStyles.pH7,
                    globalStyles.pV2,
                    globalStyles.borderRd8,
                    globalStyles.textAlignCenter,
                    globalStyles.mL2,
                    {
                      backgroundColor: '#E7FFAF',
                      fontSize: 20,
                      color: '#231F20',
                      fontWeight: 'bolder',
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
