import React, { useEffect } from 'react';
import { CartStackNavProps } from '../../navigation';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  ACTUAL_WIDTH,
  ScrollCarousel,
  SectionSlider,
  colors,
  globalStyles,
  ProductDetailsTab,
  ProductOtherDetailsTab,
  Strings,
} from '@zonofi/zono-app';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { useSharedValue, withSpring } from 'react-native-reanimated';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';

const MARGIN = 12;
const SAFE_MARGINS = MARGIN * 2;
const WIDTH = ACTUAL_WIDTH - SAFE_MARGINS;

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
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  useEffect(() => {
    fetch({
      workspaceId: selectedPrincipal.sellerId,
      // workspaceId: '3843ba39-b30b-441f-a9b5-dae37e69a8f8',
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
        // customerId: '63c8a2b7-3f35-4192-98b3-c1dbe5cf72a8',
      },
    });
  }, [selectedPrincipal]);

  return (
    <SafeAreaView
      style={[
        globalStyles.flexColAlCenterJcCenter,
        {
          backgroundColor: colors['lightTheme'].tertiary,
        },
      ]}
    >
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
        <View style={{ width: ACTUAL_WIDTH }}>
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

      <View
        style={[
          {
            position: 'absolute',
            bottom: sd.bottom + 24,
            width: '100%',
            backgroundColor: 'white',
          },
          globalStyles.p12,
          globalStyles.topBorderR8,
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
              { alignSelf: 'center', color: colors['lightTheme'].textTertiary },
            ]}
          >
            {Strings.ADD_TO_CART}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  back: {
    position: 'absolute',
    left: 7,
    top: 12,
  },
});
