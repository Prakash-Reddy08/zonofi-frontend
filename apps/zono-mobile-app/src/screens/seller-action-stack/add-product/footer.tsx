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
  screen: AddProductScreenEnum;
  onUpdateCurrentScreen: (screen: AddProductScreenEnum) => void;
}

export const Footer: React.FC<FooterProps> = ({
  screen,
  onUpdateCurrentScreen,
}) => {
  const { images, isLoading } = useAddProductContext();
  const { onButtonPress } = useAddProductAction();
  return (
    <View style={[globalStyles.gap16, globalStyles.alignItemsCenter]}>
      {screen === AddProductScreenEnum.UPLOAD_MEDIA && !images.length && (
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
      )}
      <GradientButton
        onPress={onButtonPress}
        isLoading={isLoading}
        disabled={isLoading}
        text={
          screen === AddProductScreenEnum.UPLOAD_MEDIA
            ? Strings.NEXT
            : Strings.PREVIEW
        }
        gradientColor={Array(2).fill(colors['lightTheme'].black)}
      />
    </View>
  );
};
