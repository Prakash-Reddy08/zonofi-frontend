import { Text, TouchableOpacity, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../constants';
import { colors, globalStyles } from '../styles';
import {
  CumulativeScheme,
} from '@zonofi/seller-rtk-store';

interface Props {
  onPress: () => void;
  scheme: CumulativeScheme;
}

export const CumulativeSchemeCard: React.FC<Props> = ({ scheme, onPress }) => {
  return (
    <LinearGradient
      colors={['#965BFF', '#35A9FF', '#0AECAF']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[
        globalStyles.borderRd16,
        globalStyles.p20,
        globalStyles.flexColJcSpaceBetn,
        {
          width: ACTUAL_WIDTH * 0.94,
          height: ACTUAL_HEIGHT * 0.2,
        },
      ]}
    >
      <View style={[globalStyles.gap8]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold20,
            { color: colors['lightTheme'].white },
          ]}
        >
          {Strings.SUMMER_SALE}
        </Text>
        <Text
          style={[
            globalStyles.ttHovesMedium12,
            { color: colors['lightTheme'].white, maxWidth: ACTUAL_WIDTH * 0.5 },
          ]}
        >
          {Strings.SCHEME_OFFER_DETAIL}
        </Text>
      </View>
      <TouchableOpacity onPress={onPress}>
        <Text
          style={[
            globalStyles.ttHovesMedium14,
            globalStyles.borderRd16,
            globalStyles.borderSolid,
            globalStyles.alignSelfFlexStart,
            globalStyles.p6,
            {
              color: colors['lightTheme'].white,
              borderColor: colors['lightTheme'].white,
            },
          ]}
        >
          {' '}
          {Strings.ORDER_NOW}
        </Text>
      </TouchableOpacity>
    </LinearGradient>
  );
};
