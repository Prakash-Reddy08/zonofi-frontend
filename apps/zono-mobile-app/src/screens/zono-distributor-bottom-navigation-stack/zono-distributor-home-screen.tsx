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
  NewProductCard,
  ZonoDistributorHomeScreenHeader,
  colors,
  fonts,
  globalStyles,
} from '@zonofi/zono-app';
import {
  getUserData,
  getWorkspace,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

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

  const handleImageLayout = (event: LayoutChangeEvent) => {
    const { height } = event.nativeEvent.layout;

    setImageContainerHeight(height);
  };
  const userName = useAppSelector(getUserData)?.firstName;
  const workspaceName = useAppSelector(getWorkspace)
    ?.spaceName.split(' ')
    .map((str) => str[0].toUpperCase() + str.slice(1).toLocaleLowerCase())
    .join(' ');

  return (
    <ScrollView
      style={[
        globalStyles.flex1,
        { marginBottom: route?.params?.bottomInsets || 0 },
      ]}
    >
      <StatusBar backgroundColor={colors['lightTheme'].white} />
      <ZonoDistributorHomeScreenHeader
        headerText={userName}
        subHeaderText={workspaceName}
        navigateToFeeds={() => {}}
        onOpenMenuDrawer={() => {}}
      />

      <View style={{ height: imageContainerHeight + 30 }}>
        <ScrollView
          horizontal
          style={[
            {
              margin: 16,
            },
          ]}
          contentContainerStyle={{ gap: 12 }}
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
        style={{ margin: 16 }}
        contentContainerStyle={{ gap: 12 }}
      >
        {Array(5)
          .fill(0)
          .map((_, index) => (
            <NewProductCard key={index} />
          ))}
      </ScrollView>

      <View
        style={[
          globalStyles.m16,
          // globalStyles.mB40,
          globalStyles.p16,
          globalStyles.borderRd16,
          { backgroundColor: '#F9D8FF', marginBottom: 100 },
        ]}
      >
        <View>
          <Text
            style={[fonts.ttHovesDemiBold, { fontSize: 18, color: '#231F20' }]}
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
                fonts.ttHovesDemiBold,
                globalStyles.pH8,
                globalStyles.pV4,
                globalStyles.borderRd8,
                globalStyles.mL2,
                {
                  backgroundColor: '#E7FFAF',
                  fontSize: 16,
                  color: '#231F20',
                  textAlign: 'center',
                },
              ]}
            >
              Pro
            </Text>
          </View>
        </View>
        <View>
          {[
            '+ 25k messages a month',
            '+ Download files enabled',
            '+ Payments & campaign management',
          ].map((text) => (
            <Text
              style={[fonts.ttHovesMedium, { fontSize: 12, color: '#231F20' }]}
            >
              {text}
            </Text>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};
