import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  AddProductMediaModal,
  AnimatedTextInput,
  colors,
  formatToIndianCurrency,
  globalStyles,
  GradientButton,
  InputKeyboardType,
  Strings,
  Text,
  TopHeader,
  valueRequired,
} from '@zonofi/zono-app';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { SellerActionStackNavProps } from '../../../navigation';

const PRODUCT_IMG_SIZE = 115;
const BANNER_IMG_SIZE = 188;

enum SwipeScreen {
  UPLOAD_MEDIA = 'Upload Media',
  PRODUCT_INFO = 'Product info',
}

export const AddProductScreen: React.FC<
  SellerActionStackNavProps<'AddProductScreen'>
> = ({ navigation }) => {
  const addProductModalRef = React.useRef<BottomSheetModal>(null);
  const onOpenAddProductModal = () => {
    addProductModalRef.current?.present();
  };
  const [swipeScreen, setSwipeScreen] = React.useState<SwipeScreen>(
    SwipeScreen.UPLOAD_MEDIA
  );

  const onUpdateSwipeScreen = (screen: SwipeScreen) => {
    setSwipeScreen(screen);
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
          <Header screen={swipeScreen} />
          {swipeScreen === SwipeScreen.UPLOAD_MEDIA && (
            <ProductImageUpload onPress={onOpenAddProductModal} />
          )}
          {swipeScreen === SwipeScreen.UPLOAD_MEDIA && (
            <BannerImageUpload onPress={onOpenAddProductModal} />
          )}
          {swipeScreen === SwipeScreen.PRODUCT_INFO && <ProductInfoForm />}
        </View>
        <Footer
          screen={swipeScreen}
          onUpdateSwipeScreen={onUpdateSwipeScreen}
        />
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

interface HeaderProps {
  screen: SwipeScreen;
}
const Header: React.FC<HeaderProps> = ({ screen }) => (
  <View style={[globalStyles.gap4]}>
    <Text
      style={[
        globalStyles.ttHovesDemiBold20,
        {
          color: colors['lightTheme'].primaryTextBlack,
        },
      ]}
    >
      {screen === SwipeScreen.UPLOAD_MEDIA ? 'Upload Media' : 'Product info'}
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
      {screen === SwipeScreen.UPLOAD_MEDIA
        ? 'Upload product images from all the direction. We will scan the images to fetch the product information.'
        : 'Upload product images from all the direction. We will scan the images to fetch the product information.'}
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
interface FooterProps {
  screen: SwipeScreen;
  onUpdateSwipeScreen: (screen: SwipeScreen) => void;
}
const Footer: React.FC<FooterProps> = ({ screen, onUpdateSwipeScreen }) => (
  <View style={[globalStyles.gap16, globalStyles.alignItemsCenter]}>
    {screen === SwipeScreen.UPLOAD_MEDIA && (
      <TouchableOpacity
        onPress={() => {
          onUpdateSwipeScreen(SwipeScreen.PRODUCT_INFO);
        }}
      >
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
    )}
    <GradientButton
      onPress={() => {}}
      text={
        screen === SwipeScreen.UPLOAD_MEDIA ? Strings.NEXT : Strings.PREVIEW
      }
      gradientColor={Array(2).fill(colors['lightTheme'].black)}
    />
  </View>
);

interface ProductInfoFormProps {}
interface ProductInfo {
  productTitle: string;
  description: string;
  price: string;
  category: string;
}

const ProductInfoForm: React.FC<ProductInfoFormProps> = () => {
  const [productInfo, setProductInfo] = React.useState<ProductInfo>({
    productTitle: '',
    description: '',
    price: '',
    category: '',
  });

  const onUpdateProductInfo = (key: string, value: string) => {
    setProductInfo((prev) => ({
      ...prev,
      [key]: value,
    }));
  };
  const inputs = React.useMemo(() => {
    const items: any[] = [
      {
        type: 'text',
        key: 'productTitle',
        label: 'Product Title*',
        validationRules: [valueRequired],
      },
      {
        type: 'text',
        key: 'description',
        label: 'Description',
        multiline: true,
        numberOfLines: 2,
        validationRules: [valueRequired],
      },
      {
        type: 'text',
        key: 'price',
        label: 'Price',
        prefix: '₹',
        keyboardType: InputKeyboardType.NUMBER,
        validationRules: [valueRequired],
      },
      {
        type: 'text',
        key: 'category',
        label: 'Category',
        validationRules: [valueRequired],
      },
    ];
    return items;
  }, []);
  return (
    <View style={[globalStyles.gap16]}>
      <View
        style={[
          globalStyles.gap16,
          globalStyles.p16,
          globalStyles.borderRd12,
          {
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
      >
        {inputs.map((inputProps) => (
          <AnimatedTextInput
            {...inputProps}
            value={productInfo?.[inputProps.key]}
            onChangeText={(text) => {
              const changedText =
                inputProps?.key === 'invoiceAmount'
                  ? formatToIndianCurrency(text)
                  : text;
              onUpdateProductInfo(inputProps.key, changedText);
            }}
            labelText={globalStyles.ttHovesMedium14.fontFamily}
            bordercolor={colors['lightTheme'].textSecondary}
            labeltextColor={colors['lightTheme'].textSecondary}
            textFontStyle={globalStyles.ttHovesMedium16}
            checkFocus={false}
          />
        ))}
      </View>
      <TouchableOpacity
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.gap16,
          globalStyles.p16,
          globalStyles.borderRd12,
          {
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesMedium16,
            {
              color: colors['lightTheme'].primaryTextBlack,
            },
          ]}
        >
          Other details (optional)
        </Text>
        <Icon
          type={'antdesign'}
          name="right"
          size={18}
          color={colors['lightTheme'].midGrey}
        />
      </TouchableOpacity>
    </View>
  );
};
