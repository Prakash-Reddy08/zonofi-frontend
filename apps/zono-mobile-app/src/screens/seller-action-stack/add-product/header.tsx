import {
  AddProductScreenEnum,
  colors,
  globalStyles,
  Strings,
  Text,
} from '@zonofi/zono-app';
import { View } from 'react-native';

interface HeaderProps {
  screen: AddProductScreenEnum;
}
export const Header: React.FC<HeaderProps> = ({ screen }) => (
  <View style={[globalStyles.gap4, globalStyles.pH16, globalStyles.pT16]}>
    <Text
      style={[
        globalStyles.ttHovesDemiBold20,
        {
          color: colors['lightTheme'].primaryTextBlack,
        },
      ]}
    >
      {screen === AddProductScreenEnum.UPLOAD_MEDIA
        ? 'Upload Media'
        : 'Product info'}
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
      {Strings.UPLOAD_PRODUCT_IMAGES_FROM_ALL_DIRECTIONS}
    </Text>
  </View>
);
