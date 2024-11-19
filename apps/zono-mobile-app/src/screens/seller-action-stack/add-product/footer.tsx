import {
  AddProductScreenEnum,
  colors,
  globalStyles,
  GradientButton,
  Strings,
  Text,
  useAddProductAction,
  useAddProductContext,
} from '@zonofi/zono-app';
import { TouchableOpacity, View } from 'react-native';

interface FooterProps {
  onUpdateCurrentScreen: (screen: AddProductScreenEnum) => void;
}

export const Footer: React.FC<FooterProps> = ({ onUpdateCurrentScreen }) => {
  const { currentScreen, images, isLoading } = useAddProductContext();
  const isDisabled =
    isLoading ||
    (currentScreen === AddProductScreenEnum.UPLOAD_MEDIA && !images.length);
  const { onButtonPress } = useAddProductAction();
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
      <GradientButton
        onPress={onButtonPress}
        isLoading={isLoading}
        disabled={isDisabled}
        text={
          currentScreen === AddProductScreenEnum.PREVIEW_SCREEN
            ? Strings.ADD_PRODUCTS.slice(0, -1)
            : currentScreen === AddProductScreenEnum.UPLOAD_MEDIA
            ? Strings.NEXT
            : Strings.PREVIEW
        }
        gradientColor={Array(2).fill(colors['lightTheme'].black)}
      />
    </View>
  );
};
