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
  getUserData,
  getWorkspace,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCumulativeCampaignsQuery,
  useLazyGetCumulativeProductsQuery,
  useLazyListCartQuery,
} from '@zonofi/seller-rtk-store';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import LinearGradient from 'react-native-linear-gradient';
import { DrawerActions } from '@react-navigation/native';
import { Skeleton } from '@rneui/themed';
import { TouchableOpacity } from 'react-native-gesture-handler';

interface Principal {
  spaceName: string;
  customerInviteId: string;
  sellerworkspaceId: string;
  poFileRes: PoListOrderResponse | null;
}

const homescreenjson = {
  promotionImageUrl: ['offer_product1.png', 'offer_product1.png'],
  principals: [
    {
      spaceName: 'Suruchi',
      customerInviteId: 'dfc1e987-6f60-4f0f-9f4a-8c8b18c9a883',
      sellerworkspaceId: 'dfc1e987-6f60-4f0f-9f4a-8c8b18c9a883',
      products: [
        {
          productVariantId: 23002020111,
          imageUrl: 'suruchi.png',
          productName: 'Chilly Powder',
          qnty: '500gm',
          MOQ: 8,
          price: 143,
          ptr: 151,
          margin: 8,
        },
        {
          productVariantId: 23002020113,
          imageUrl: 'suruchi1.png',
          principalName: 'Suruchi',
          productName: 'Sufalam - Chole Masala ',
          qnty: '12gm',
          price: 210,
          ptr: 210,
          MOQ: 8,
          margin: 8,
        },
      ],
    },
    {
      spaceName: 'Waghmare',
      customerInviteId: 'dfc1e987-6f60-4f0f-9f4a-8c8b18c9a883',
      sellerworkspaceId: 'dfc1e987-6f60-4f0f-9f4a-8c8b18c9a883',
      products: [
        {
          productVariantId: 23002020112,
          imageUrl: 'waghmare.png',
          productName: 'Sufalam - Chole Masala',
          qnty: '12gm',
          price: 10,
          ptr: 12,
          margin: 2,
          MOQ: 8,
        },
      ],
    },
  ],
};

const IMAGE_DIMENTION = ACTUAL_WIDTH * 0.8;

export const ZonoDistributorHomeScreen: React.FC<
  ZonoDistributorBottomNavigationStackNavProps<'ZonoDistributorHomeScreen'>
> = ({ navigation, route }) => {
  const [fetchCampaigns, campaignsRes] = useLazyGetCumulativeCampaignsQuery();
  const [fetchProducts, productsRes] = useLazyGetCumulativeProductsQuery();
  const [fetchCart, cartPoFileRes] = useLazyListCartQuery();
  const [products, setProducts] = React.useState<CumulativeProductDetails[]>();
  const [principals, setPrincipals] =
    React.useState<Record<string, Principal>>();
  const [principalsObj, setPrincipalsObj] =
    React.useState<Record<string, Principal>>();

  const workspaceName = useAppSelector(getWorkspace)?.spaceName || '';
  const workspaceId = useAppSelector(getWorkspaceId);
  const userName = useAppSelector(getUserData)?.firstName;

  const [imageContainerHeight, setImageContainerHeight] =
    React.useState<number>(IMAGE_DIMENTION);

  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const handlePresentModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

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

  React.useEffect(() => {
    if (campaignsRes.isSuccess) {
      console.log('campaignsRes => ', campaignsRes);
    }
  }, [campaignsRes]);

  React.useEffect(() => {
    if (Object.values(principals || {}).length > 0) {
      const tempPrincipalsObj = { ...principals };
      const tempPrincipalsArray = Object.values(principals);
      Promise.all(
        tempPrincipalsArray.map((principal) =>
          fetchCart({
            workspaceId: principal.sellerworkspaceId,
            body: {
              customerId: principal.customerInviteId,
            },
          }).then((res) => {
            if (res.isSuccess) {
              tempPrincipalsObj[principal.sellerworkspaceId] = {
                ...tempPrincipalsObj[principal.sellerworkspaceId],
                poFileRes: res.data,
              };
            }
          })
        )
      ).finally(() => {
        setPrincipalsObj(tempPrincipalsObj);
      });
    }
  }, [principals]);
  React.useEffect(() => {
    if (productsRes.isSuccess) {
      console.log('productsRes => ', productsRes);
      let allProducts = [];
      let allPrincipal = [];
      let principalObj: Record<string, Principal> = {};
      productsRes.data?.principals.forEach((principal) => {
        if (!principalObj[principal.sellerworkspaceId]) {
          principalObj[principal.sellerworkspaceId] = {
            spaceName: principal.spaceName,
            customerInviteId: principal.customerInviteId,
            sellerworkspaceId: principal.sellerworkspaceId,
            poFileRes: null,
          };
        }

        const products = principal.products.map((product) => ({
          spaceName: principal.spaceName,
          customerInviteId: principal.customerInviteId,
          sellerworkspaceId: principal.sellerworkspaceId,
          ...product,
        }));
        allProducts.push(...products);
      });

      setProducts(allProducts);
      setPrincipals(principalObj);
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
        {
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
                : campaignsRes.data?.map((campaignUrl, index) => (
                    <TouchableOpacity
                      onPress={() => {
                        navigation.navigate(
                          ZONOAPPROUTES.ZONO_DISTRIBUTOR_PRINCIPAL_SELECTION_SCREEN
                        );
                      }}
                    >
                      <Image
                        onLayout={handleImageLayout}
                        key={index}
                        source={{ uri: campaignUrl }}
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
        }
        {!productsRes.error && products?.length > 0 && (
          <>
            <Text
              style={[
                globalStyles.mH16,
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
                    <NewProductCard
                      key={index}
                      {...product}
                      poFileRes={
                        principalsObj?.[product?.sellerworkspaceId]?.poFileRes
                      }
                    />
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
