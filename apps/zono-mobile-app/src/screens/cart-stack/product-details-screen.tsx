import React, { useEffect } from 'react';
import { CartStackNavProps } from '../../navigation';
import { Text, TouchableOpacity, View } from 'react-native';
import {
  ACTUAL_WIDTH,
  ScrollCarousel,
  SectionSlider,
  colors,
  globalStyles,
  ProductDetailsTab,
  ProductOtherDetailsTab,
  Strings,
  ACTUAL_HEIGHT,
} from '@zonofi/zono-app';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { useSharedValue, withSpring } from 'react-native-reanimated';
import {
  getSelectedPrincipalAccount,
  useAppSelector,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';

const MARGIN = 12;
const SAFE_MARGINS = MARGIN * 2;
const WIDTH = ACTUAL_WIDTH - SAFE_MARGINS;
const HEIGHT = '85%';

export const ProductDetailsScreen: React.FC<
  CartStackNavProps<'ProductDetailsScreen'>
> = ({ route }) => {
  const pvId = route?.params?.id;

  const x = useSharedValue(0);

  const sliderRef = React.useRef(null);
  const onNextClick = (index: number) => {
    sliderRef?.current?.scrollTo({
      x: ACTUAL_WIDTH * index,
      y: 0,
      animated: true,
    });
  };
  const sd = useSafeAreaInsets();

  const [fetch, response] = useGetProductsListMutation();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  useEffect(() => {
    fetch({
      workspaceId: selectedPrincipal.principalWorkspaceId,
      body: {
        includeFacets: true,
        includeDivisions: true,
        includeCfas: true,
        productVariantId: pvId,
      },
      params: {
        pageNo: 1,
        pageSize: 1,
        customerId: selectedPrincipal?.inviteId,
      },
    });
  }, [selectedPrincipal]);

  return (
    <SafeAreaView
      style={[
        {
          backgroundColor: colors['lightTheme'].tertiary,
        },
      ]}
    >
      <View
        style={[
          globalStyles.flexColAlCenterJcSpaceBetn,
          { height: ACTUAL_HEIGHT * 0.78 },
        ]}
      >
        <View style={[globalStyles.flexColumnAlCenter]}>
          <View style={[globalStyles.mB15]}>
            <SectionSlider
              sharedValue={x}
              sideEffects={onNextClick}
              height={32}
              safeMargins={SAFE_MARGINS}
              firstSectionText="Details"
              secondSectionText="Other Details"
              slideTextColor={colors['lightTheme'].grey}
              sliderTextColor={colors['lightTheme'].textTertiary}
              slideBackgroundColor={colors['lightTheme'].secondary}
              sliderBackgroundColor={colors['lightTheme'].crayolaBlue}
            />
          </View>
          <ScrollCarousel
            ref={sliderRef}
            onScroll={(index) => {
              if (index === 0) {
                x.value = withSpring(0);
              }
              if (index === 1) {
                x.value = withSpring(WIDTH / 2);
              }
            }}
          >
            <View style={[{ width: ACTUAL_WIDTH }, globalStyles.mB5]}>
              <ProductDetailsTab
                productDetails={response?.data?.products[0]?.productVariants[0]}
              />
            </View>

            <View style={{ width: ACTUAL_WIDTH }}>
              <ProductOtherDetailsTab
                productDetails={response?.data?.products[0]?.productVariants[0]}
              />
            </View>
          </ScrollCarousel>
        </View>
        <View
          style={[
            globalStyles.width100,
            globalStyles.p12,
            globalStyles.topBorderR8,
            { backgroundColor: colors['lightTheme'].secondary },
          ]}
        >
          <TouchableOpacity
            style={[
              globalStyles.borderRd8,
              { backgroundColor: colors['lightTheme'].crayolaBlue },
            ]}
          >
            <Text
              style={[
                globalStyles.poppinBold16,
                globalStyles.pV12,
                {
                  color: colors['lightTheme'].textTertiary,
                },
                globalStyles.textAlignCenter,
              ]}
            >
              {Strings.ADD_TO_CART}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};
