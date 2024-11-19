import { colors, globalStyles, Text } from '@zonofi/zono-app';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';

interface BannerUploadSectionProps {
  onPress: () => void;
}

export const BannerUploadSection: React.FC<BannerUploadSectionProps> = ({
  onPress,
}) => (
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

const styles = StyleSheet.create({
  bannerImage: {
    paddingVertical: 70,
    paddingHorizontal: 16,
    backgroundColor: colors['lightTheme'].white,
  },
});
