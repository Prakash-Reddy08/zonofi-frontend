import { Text, TouchableOpacity, View } from 'react-native';
import { SVGS } from '../assets';
import { colors, globalStyles } from '../styles';

// interface AvatarProps {

// }
export const AvatarView = () => {
  return (
    <View style={[globalStyles.alignItemsCenter]}>
      <SVGS.EmptyAvatar />
      <TouchableOpacity
        style={[
          globalStyles.posAbsolute,
          {
            left: '58%',
            top: 50,
            backgroundColor: colors['lightTheme'].secondary,
            borderStyle: 'solid',
            borderWidth: 3,
            borderColor: colors['lightTheme'].grey97Opacity,
          },
          globalStyles.p5,
          globalStyles.borderRd50,
        ]}
      >
        <SVGS.CameraIcon />
      </TouchableOpacity>
      <Text
        style={[
          globalStyles.poppinSemiBold20,
          { color: colors['lightTheme'].textPrimary },
        ]}
      >
        Sudarshan Kalla
      </Text>
      <Text
        style={[
          globalStyles.poppinRegular14,
          { color: colors['lightTheme'].textSecondary },
        ]}
      >
        +91 8765432190
      </Text>
      <Text
        style={[
          globalStyles.poppinRegular14,
          { color: colors['lightTheme'].textSecondary },
        ]}
      >
        Sridhar.enterprises1@gmail.com
      </Text>
    </View>
  );
};
