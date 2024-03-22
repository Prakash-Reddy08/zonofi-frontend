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
  FeedsModal,
  NewProductCard,
  SVGS,
  ZonoDistributorHomeScreenHeader,
  colors,
  fonts,
  globalStyles,
} from '@zonofi/zono-app';
import {
  EntityType,
  getUserData,
  getWorkspace,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import LinearGradient from 'react-native-linear-gradient';
import { DrawerActions } from '@react-navigation/native';

const productoffer1 = require('./assets/png/offer-product1.png');
const productoffer2 = require('./assets/png/offer-product2.png');

const homescreenjson = {
  promotionImageUrl: ['offer-product1.png', 'offer-product1.png'],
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
  const userName = useAppSelector(getUserData)?.firstName;
  const workspaceName = useAppSelector(getWorkspace)
    ?.spaceName.split(' ')
    ?.map((str) => str?.[0]?.toUpperCase() + str?.slice(1)?.toLocaleLowerCase())
    ?.join(' ');

  return (
    <>
      <ZonoDistributorHomeScreenHeader
        headerText={userName}
        subHeaderText={workspaceName}
        onOpenMenuDrawer={() => {
          navigation?.dispatch(DrawerActions?.toggleDrawer())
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
        <View style={{ height: imageContainerHeight + 30 }}>
          <ScrollView
            horizontal
            style={[
              {
                padding: 16,
              },
            ]}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 12, paddingRight: 25 }}
          >
            {[productoffer1, productoffer2].map((imageSource, index) => (
              <Image
                onLayout={handleImageLayout}
                key={index}
                source={imageSource}
                style={[
                  {
                    borderRadius: 4,
                    width: IMAGE_DIMENTION,
                    aspectRatio: 17 / 14,
                  },
                ]}
                resizeMode="contain"
              />
            ))}
          </ScrollView>
        </View>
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
          {Array(5)
            .fill(0)
            .map((_, index) => (
              <NewProductCard key={index} />
            ))}
        </ScrollView>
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
