import {
  colors,
  globalStyles,
  GradientButton,
  Strings,
  Text,
  useAddProductContext,
} from '@zonofi/zono-app';
import { TouchableOpacity, View } from 'react-native';
import { SwipeScreen } from './type';

interface FooterProps {
  screen: SwipeScreen;
  onUpdateSwipeScreen: (screen: SwipeScreen) => void;
}

export const Footer: React.FC<FooterProps> = ({
  screen,
  onUpdateSwipeScreen,
}) => {
  const { images } = useAddProductContext();
  return (
    <View style={[globalStyles.gap16, globalStyles.alignItemsCenter]}>
      {screen === SwipeScreen.UPLOAD_MEDIA && !images.length && (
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
};
