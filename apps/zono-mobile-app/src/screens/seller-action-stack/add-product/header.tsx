import { colors, globalStyles, Text } from '@zonofi/zono-app';
import { SwipeScreen } from './type';
import { View } from 'react-native';

interface HeaderProps {
  screen: SwipeScreen;
}
export const Header: React.FC<HeaderProps> = ({ screen }) => (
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
