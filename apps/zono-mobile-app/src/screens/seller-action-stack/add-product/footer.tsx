import { useRoute } from '@react-navigation/native';
import {
  AddProductScreenEnum,
  AddToCart,
  AddToCartVariant,
  colors,
  globalStyles,
  GradientButton,
  useAddProductAction,
  useAddProductContext,
} from '@zonofi/zono-app';
import { View } from 'react-native';

interface FooterProps {
  onUpdateCurrentScreen: (screen: AddProductScreenEnum) => void;
}

export const Footer: React.FC<FooterProps> = ({ onUpdateCurrentScreen }) => {
  const { params } = useRoute();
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
      {!params.id && (
        <GradientButton
          onPress={onButtonPress}
          isLoading={isLoading}
          disabled={isDisabled}
          text={getFooterButtonTitle()}
          gradientColor={Array(2).fill(colors['lightTheme'].black)}
        />
      )}

      {params.id && !isProductDetailLoading && (
        <AddToCart
          selectedOrder={productDetail}
          variant={AddToCartVariant.DETAILS}
        />
      )}
    </View>
  );
};
