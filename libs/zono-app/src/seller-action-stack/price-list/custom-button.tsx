import { ActivityIndicator, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { colors, globalStyles } from '../../styles';
import { Text } from '../../common';

interface CustomButtonProps {
  countText: string;
  titleText: string;
  onButtonPress: () => void;
  showLoader?: boolean;
}

export const CustomButton: React.FC<CustomButtonProps> = (props) => {
  const { countText, titleText, onButtonPress, showLoader } = props;
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={[
        globalStyles.mH16,
        globalStyles.pL12,
        globalStyles.pR16,
        globalStyles.borderRd12,
        globalStyles.flexRowAlCenterJcSpaceBetn,
        showLoader ? globalStyles.pV18 : globalStyles.pV16,
        { backgroundColor: colors['lightTheme'].black },
      ]}
      onPress={onButtonPress}
    >
      <Text
        style={[
          globalStyles.ttHovesMedium14,
          { color: colors['lightTheme'].white },
        ]}
      >
        {countText}
      </Text>
      {showLoader ? (
        <ActivityIndicator size={'small'} color={colors['lightTheme'].white} />
      ) : (
        <View style={[globalStyles.flexRowAlCenter]}>
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              globalStyles.mR6,
              { color: colors['lightTheme'].white },
            ]}
          >
            {titleText}
          </Text>
          <Icon
            type={'feather'}
            name={'chevron-right'}
            size={24}
            color={colors['lightTheme'].white}
          />
        </View>
      )}
    </TouchableOpacity>
  );
};
