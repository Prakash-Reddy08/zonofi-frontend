import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { SellerActionStackNavProps } from '../../../navigation';
import {
  colors,
  globalStyles,
  Strings,
  TopHeader,
  Text,
  GradientButton,
  AddProductMediaModal,
} from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React from 'react';

const PRODUCT_IMG_SIZE = 115;
const BANNER_IMG_SIZE = 188;

export const AddProductScreen: React.FC<
  SellerActionStackNavProps<'AddProductScreen'>
> = ({ navigation }) => {
  const addProductModalRef = React.useRef<BottomSheetModal>(null);
  const onOpenAddProductModal = () => {
    addProductModalRef.current?.present();
  };
  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.mB12,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={'Add Product'}
        onCrossPress={() => {
          navigation.goBack();
        }}
      />
      <View
        style={[
          globalStyles.flex1,
          globalStyles.flexColJcSpaceBetn,
          globalStyles.pH16,
          globalStyles.pT16,
        ]}
      >
        <View style={[globalStyles.gap24]}>
          <UploadMediaInstruction />
          <ProductImageUpload onPress={onOpenAddProductModal} />
          <BannerImageUpload onPress={onOpenAddProductModal} />
        </View>
        <Footer />
      </View>
      <AddProductMediaModal ref={addProductModalRef} />
    </View>
  );
};

const styles = StyleSheet.create({
  productImage: {
    height: PRODUCT_IMG_SIZE,
    width: PRODUCT_IMG_SIZE,
    backgroundColor: colors['lightTheme'].white,
  },
  bannerImage: {
    paddingVertical: 70,
    paddingHorizontal: 16,
    backgroundColor: colors['lightTheme'].white,
  },
});

const UploadMediaInstruction = () => (
  <View style={[globalStyles.gap4]}>
    <Text
      style={[
        globalStyles.ttHovesDemiBold20,
        {
          color: colors['lightTheme'].primaryTextBlack,
        },
      ]}
    >
      Upload Media
    </Text>
    <Text
      style={[
        globalStyles.ttHovesRegular12,
        {
          color: colors['lightTheme'].textSecondary,
          letterSpacing: -0.12,
        },
      ]}
    >
      Upload product images from all the direction. We will scan the images to
      fetch the product information.
    </Text>
  </View>
);

interface ProductImageUploadProps {
  onPress: () => void;
}
const ProductImageUpload: React.FC<ProductImageUploadProps> = ({ onPress }) => (
  <View style={[globalStyles.gap12]}>
    <Text
      style={[
        globalStyles.ttHovesDemiBold10,
        {
          color: colors['lightTheme'].primaryTextBlack,
        },
      ]}
    >
      PRODUCT IMAGES
    </Text>
    <TouchableOpacity
      activeOpacity={0.6}
      onPress={onPress}
      style={[
        styles.productImage,
        globalStyles.alCentJcCenter,
        globalStyles.borderRd12,
      ]}
    >
      <Icon
        name="image"
        type={'evilicon'}
        size={24}
        color={colors['lightTheme'].brandiesBlue}
      />
    </TouchableOpacity>
  </View>
);

interface BannerImageUploadProps {
  onPress: () => void;
}
const BannerImageUpload: React.FC<BannerImageUploadProps> = ({ onPress }) => (
  <View style={[globalStyles.gap12]}>
    <Text
      style={[
        globalStyles.ttHovesDemiBold10,
        {
          color: colors['lightTheme'].primaryTextBlack,
        },
      ]}
    >
      BANNER/CAMPAIN IMAGES
    </Text>
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.6}
      style={[
        styles.bannerImage,
        globalStyles.alCentJcCenter,
        globalStyles.borderRd12,
      ]}
    >
      <Icon
        name="image"
        type={'evilicon'}
        size={24}
        color={colors['lightTheme'].brandiesBlue}
      />
      <Text
        style={[
          globalStyles.ttHovesRegular16,
          {
            letterSpacing: -0.14,
            color: colors['lightTheme'].textSecondary,
          },
        ]}
      >
        Min 1024px x 576px and max image size 5 MB
      </Text>
    </TouchableOpacity>
  </View>
);
const Footer = () => (
  <View style={[globalStyles.gap16, globalStyles.alignItemsCenter]}>
    <TouchableOpacity onPress={() => {}}>
      <Text
        style={[
          globalStyles.ttHovesDemiBold14,
          {
            color: colors['lightTheme'].brandiesBlue,
          },
        ]}
      >
        I don’t have images
      </Text>
    </TouchableOpacity>
    <GradientButton
      onPress={() => {}}
      text={Strings.NEXT}
      gradientColor={Array(2).fill(colors['lightTheme'].black)}
    />
  </View>
);
