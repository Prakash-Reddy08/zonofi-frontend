import React from 'react';
import { Image, StyleSheet, Text, View, ScrollView } from 'react-native';
import { getBackgroundColor } from '@zonofi/chats-common';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  colors,
  globalStyles,
  ListShimmerLoader,
  SegmentBgColors,
  SegmentsDisplayMap,
  SegmentTextColors,
  Strings,
  Tag,
  useAddProductContext,
} from '@zonofi/zono-app';
import { OtherDetailPreviewSection } from './other-detail-preview-section';
import { CfaPreviewSection } from './cfa-preview-section';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { getFormattedAmount } from '@zonofi/common';
const ShimmerView = createShimmerPlaceholder(LinearGradient);

interface Props {
  isShowLoader?: boolean;
}
export const ProductPreviewSection: React.FC<Props> = ({
  isShowLoader = false,
}) => {
  const { images, product } = useAddProductContext();
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);

  const baseOptions = {
    width: ACTUAL_WIDTH,
    height: ACTUAL_HEIGHT * 0.2,
  } as const;

  return (
    <View style={[globalStyles.gap24, globalStyles.mB24]}>
      <View
        style={[
          globalStyles.gap20,
          globalStyles.pH16,
          globalStyles.pB16,
          {
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
      >
        <View style={[globalStyles.alCentJcCenter, globalStyles.mT16]}>
          <ShimmerView
            height={baseOptions.height}
            width={baseOptions.width}
            visible={!isShowLoader}
            shimmerStyle={globalStyles.borderRd6}
          >
            {!!images.length && (
              <View
                style={[
                  globalStyles.mV14,
                  globalStyles.gap16,
                  globalStyles.alCentJcCenter,
                  baseOptions,
                ]}
              >
                <ScrollView
                  horizontal
                  pagingEnabled
                  showsHorizontalScrollIndicator={false}
                  onScroll={(e) => {
                    const index = Math.round(
                      e.nativeEvent.contentOffset.x / baseOptions.width
                    );
                    setCurrentImageIndex(index);
                  }}
                  scrollEventThrottle={16}
                >
                  {images.map((item, index) => (
                    <Image
                      key={index}
                      source={{ uri: item.path }}
                      style={{
                        width: baseOptions.width,
                        height: baseOptions.height,
                      }}
                      resizeMode="contain"
                    />
                  ))}
                </ScrollView>

                <View style={[defaultStyles.pagination]}>
                  {Array(images.length > 5 ? 5 : images.length)
                    .fill(0)
                    .map((_, index: number) => {
                      const isActive = index === currentImageIndex % 5;
                      return (
                        <View
                          key={index}
                          style={[
                            defaultStyles.dot,
                            isActive && defaultStyles.activeDot,
                            { opacity: isActive ? 1 : 0.8 },
                          ]}
                        />
                      );
                    })}
                </View>
              </View>
            )}
          </ShimmerView>
        </View>

        <View style={globalStyles.gap2}>
          {isShowLoader ? (
            <ListShimmerLoader
              containerStyle={[
                globalStyles.gap12,
                globalStyles.flexWrap,
                globalStyles.flexRow,
              ]}
              listItemCount={3}
              height={ACTUAL_HEIGHT * 0.02}
              width={ACTUAL_WIDTH * 0.09}
              shimmerStyle={[globalStyles.borderRd12]}
            />
          ) : (
            <View
              style={[
                globalStyles.flexRowAlCenter,
                globalStyles.flexWrap,
                globalStyles.gap8,
                globalStyles.mB6,
              ]}
            >
              {/* Segments */}
              {!!product.segments?.length &&
                product.segments.map((item, index) => (
                  <Tag
                    key={`seg-${index}`}
                    text={`${SegmentsDisplayMap[item.segmentName]} ${
                      item.segmentName
                    }`}
                    textColor={SegmentTextColors[item.segmentName]}
                    backgroundColor={SegmentBgColors[item.segmentName]}
                  />
                ))}

              {/* Divider only if segments exist */}
              {!!product.segments?.length && (
                <View
                  style={{
                    width: 1,
                    height: 18,
                    backgroundColor: colors.lightTheme.mistGray,
                  }}
                />
              )}

              {/* Categories */}
              {!!product.category?.length &&
                product.category.map((item, index) => {
                  const categoryName =
                    item?.categoryHeirarchy?.split('-')?.at(-1) || '';
                  return (
                    <Tag
                      key={`cat-${index}`}
                      text={categoryName}
                      textColor="#00000099"
                      backgroundColor={getBackgroundColor(categoryName)}
                    />
                  );
                })}
            </View>
          )}
          <ShimmerView
            visible={!isShowLoader}
            height={ACTUAL_HEIGHT * 0.02}
            width={ACTUAL_WIDTH * 0.4}
            shimmerStyle={globalStyles.borderRd6}
          >
            <Text
              style={[
                globalStyles.ttHovesDemiBold20,
                {
                  color: colors['lightTheme'].primaryTextBlack,
                  letterSpacing: -0.2,
                },
              ]}
            >
              {product.title}
            </Text>
          </ShimmerView>
        </View>
        <View style={[globalStyles.flexRow, globalStyles.gap2]}>
          <Text
            style={[
              globalStyles.ttHovesDemiBold18,
              {
                color: colors['lightTheme'].primaryTextBlack,
                letterSpacing: -0.18,
              },
            ]}
          >
            {`${Strings.PRICE}: `}
          </Text>
          <ShimmerView
            visible={!isShowLoader}
            height={ACTUAL_HEIGHT * 0.02}
            width={ACTUAL_WIDTH * 0.27}
            shimmerStyle={[
              globalStyles.alignSelfCenter,
              globalStyles.borderRd6,
            ]}
          >
            <Text
              style={[
                globalStyles.ttHovesDemiBold18,
                {
                  color: colors['lightTheme'].primaryTextBlack,
                  letterSpacing: -0.18,
                },
              ]}
            >
              {getFormattedAmount(Number(product.price), true)}
            </Text>
          </ShimmerView>
        </View>
        <View style={globalStyles.gap12}>
          <Text
            style={[
              globalStyles.ttHovesDemiBold10,
              {
                color: colors['lightTheme'].primaryTextBlack,
                letterSpacing: 1.2,
              },
            ]}
          >
            {'DESCRIPTION'}
          </Text>
          <ShimmerView
            visible={!isShowLoader}
            height={ACTUAL_HEIGHT * 0.02}
            width={ACTUAL_WIDTH * 0.4}
            shimmerStyle={globalStyles.borderRd6}
          >
            <Text
              style={[
                globalStyles.ttHovesRegular14,
                {
                  color: colors['lightTheme'].primaryTextBlack,
                  letterSpacing: -0.14,
                },
              ]}
            >
              {product.description}
            </Text>
          </ShimmerView>
        </View>
      </View>
      {/* other details */}
      <OtherDetailPreviewSection isShowLoader={isShowLoader} />
      <CfaPreviewSection isShowLoader={isShowLoader} />
    </View>
  );
};

const defaultStyles = StyleSheet.create({
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 50,
    marginHorizontal: 5,
    alignSelf: 'center',
    backgroundColor: '#00000029',
  },
  activeDot: {
    width: 9,
    height: 9,
    backgroundColor: 'gray',
  },
});
