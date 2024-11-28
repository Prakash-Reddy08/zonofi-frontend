import { RouteProp, useRoute } from '@react-navigation/native';
import { getIsDistributorFlow, useAppSelector } from '@zonofi/seller-rtk-store';
import {
  AddProductScreenEnum,
  AddToCart,
  AddToCartVariant,
  colors,
  globalStyles,
  GradientButton,
  SellerActionStackParamList,
  useAddProductAction,
  useAddProductContext,
} from '@zonofi/zono-app';
import { View } from 'react-native';

interface FooterProps {
  onUpdateCurrentScreen: (screen: AddProductScreenEnum) => void;
}

export const Footer: React.FC<FooterProps> = ({ onUpdateCurrentScreen }) => {
  const { params } =
    useRoute<RouteProp<SellerActionStackParamList, 'AddProductScreen'>>();

  const {
    currentScreen,
    images,
    isLoading,
    isProductDetailLoading,
    productDetail,
  } = useAddProductContext();

  const isDisabled =
    isLoading ||
    (currentScreen === AddProductScreenEnum.UPLOAD_MEDIA && !images.length);
  const { onButtonPress, getFooterButtonTitle } = useAddProductAction();
  const isDistributorFlow = useAppSelector(getIsDistributorFlow);

  const isShowCart =
    params?.id &&
    currentScreen === AddProductScreenEnum.PREVIEW_SCREEN &&
    productDetail &&
    !isProductDetailLoading &&
    isDistributorFlow &&
    !productDetail?.isLocked;

  return (
    <View
      style={[
        globalStyles.gap16,
        globalStyles.alignItemsCenter,
        globalStyles.pH16,
      ]}
    >
      {/* {currentScreen === AddProductScreenEnum.UPLOAD_MEDIA && !images.length && (
        <TouchableOpacity
          onPress={() => {
            onUpdateCurrentScreen(AddProductScreenEnum.PRODUCT_INFO);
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
      )} */}
      {!(
        params.id && currentScreen === AddProductScreenEnum.PREVIEW_SCREEN
      ) && (
        <GradientButton
          onPress={onButtonPress}
          isLoading={isLoading}
          disabled={isDisabled}
          text={getFooterButtonTitle()}
          gradientColor={Array(2).fill(colors['lightTheme'].black)}
        />
      )}

      {isShowCart && (
        <AddToCart
          selectedOrder={productDetail}
          variant={AddToCartVariant.DETAILS}
        />
      )}
    </View>
  );
};
