import { getBackgroundColor } from '@zonofi/chats-common';
import {
  colors,
  globalStyles,
  Tag,
  useAddProductContext,
} from '@zonofi/zono-app';
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import Carousel, { ICarouselInstance } from 'react-native-reanimated-carousel';
import { OtherDetailPreviewSection } from './other-detail-preview-section';
import { CfaPreviewSection } from './cfa-preview-section';
import { Skeleton } from 'moti/skeleton';

interface ProductPreviewSectionInterface {
  loading?: boolean;
}
export const ProductPreviewSection: React.FC<
  ProductPreviewSectionInterface
> = ({ loading }) => {
  const ref = React.useRef<ICarouselInstance>(null);
  const { images, product } = useAddProductContext();
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);

  const baseOptions = {
    width: 174,
    height: 174,
  } as const;

  return (
    <View style={[globalStyles.gap24, globalStyles.mB24]}>
      <View
        style={[
          globalStyles.gap24,
          globalStyles.pH16,
          globalStyles.pB16,
          {
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
      >
        <View style={globalStyles.alCentJcCenter}>
          <View
            style={[
              globalStyles.mV14,
              globalStyles.alCentJcCenter,
              baseOptions,
            ]}
          >
            <Carousel
              {...baseOptions}
              ref={ref}
              loop={images.length > 1}
              style={[globalStyles.width100]}
              autoPlay={false}
              data={images}
              pagingEnabled={true}
              onSnapToItem={(index) => setCurrentImageIndex(index)}
              renderItem={({ item, index }) => {
                return (
                  <Image
                    key={index}
                    source={{ uri: item.path }}
                    style={{
                      height: '100%',
                      width: '100%',
                    }}
                  />
                );
              }}
            />

            <View style={[defaultStyles.pagination]}>
              {Array(images.length > 5 ? 5 : images.length)
                .fill(0)
                .map((_, index: React.Key) => {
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
        </View>
        {!!product.category?.length && (
          <View
            style={[
              globalStyles.gap12,
              globalStyles.flexWrap,
              globalStyles.flexRow,
            ]}
          >
            {loading
              ? Array.from({ length: 3 }).map((_, index) => (
                  <Skeleton
                    key={index}
                    show={loading}
                    width={80}
                    height={30}
                    colorMode="light"
                  />
                ))
              : product.category.map((item) => {
                  const categoryName =
                    item?.categoryHeirarchy?.split('-')?.at(-1) || '';
                  const bg = getBackgroundColor(categoryName);
                  return (
                    <Tag
                      text={categoryName}
                      textColor="#00000099"
                      backgroundColor={bg}
                    />
                  );
                })}
          </View>
        )}
        <View>
          <Skeleton show={loading} width={80} height={30} colorMode="light">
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
          </Skeleton>
        </View>
        <Skeleton show={loading} width={100} height={30} colorMode="light">
          <Text
            style={[
              globalStyles.ttHovesDemiBold18,
              {
                color: colors['lightTheme'].primaryTextBlack,
                letterSpacing: -0.18,
              },
            ]}
          >
            {`Price: ₹${product.price}`}
          </Text>
        </Skeleton>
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
            DESCRIPTION
          </Text>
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
        </View>
      </View>
      {/* other details */}
      <OtherDetailPreviewSection />
      <CfaPreviewSection />
    </View>
  );
};

const defaultStyles = StyleSheet.create({
  pagination: {
    position: 'absolute',
    top: 190,
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 20,
    marginHorizontal: 5,
    backgroundColor: '#00000029',
  },
  activeDot: {
    width: 9,
    height: 9,
    backgroundColor: 'gray',
  },
});
