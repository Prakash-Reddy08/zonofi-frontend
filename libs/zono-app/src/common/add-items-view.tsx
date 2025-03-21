import { TextStyle, TouchableOpacity, View, ViewStyle } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { Text } from '../common';
import { SVGS } from '../assets';

interface AddItemsViewProps {
  onAddItemsViewPress?: () => void;
  title: string;
  subHeading?: string;
  containerStyle?: ViewStyle;
  iconViewStyle?: ViewStyle;
  iconSize?: number;
  titleStyle?: TextStyle;
  subHeadingStyle?: TextStyle;
  needRightArrow?: boolean;
  titleViewStyle?: ViewStyle;
  isDisable?: boolean;
  needLeftIcon?: boolean;
}

export const AddItemsView: React.FC<AddItemsViewProps> = ({
  onAddItemsViewPress,
  title = '',
  subHeading = '',
  containerStyle,
  iconViewStyle,
  iconSize = 17,
  titleStyle,
  subHeadingStyle,
  needRightArrow = false,
  titleViewStyle,
  isDisable = false,
  needLeftIcon = true,
}) => {
  return (
    <View>
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onAddItemsViewPress}
        style={[
          globalStyles.p16,
          globalStyles.flexRowAlCenter,
          { backgroundColor: colors['lightTheme'].white },
          containerStyle,
        ]}
        disabled={isDisable}
      >
        {needLeftIcon && (
          <View
            style={[
              globalStyles.p10,
              globalStyles.borderRd100,
              { backgroundColor: colors['lightTheme'].cerulean },
              iconViewStyle,
            ]}
          >
            <Icon
              type={'feather'}
              name={'plus'}
              size={iconSize}
              color={colors['lightTheme'].brandiesBlue}
            />
          </View>
        )}

        <View style={[titleViewStyle]}>
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              { color: colors['lightTheme'].brandiesBlue },
              titleStyle,
            ]}
          >
            {title}
          </Text>
          {subHeading && (
            <Text
              style={[
                globalStyles.ttHovesRegular12,
                { color: colors['lightTheme'].textSecondary },
                subHeadingStyle,
              ]}
            >
              {subHeading}
            </Text>
          )}
        </View>
        {needRightArrow && <SVGS.GreyLeftArrow />}
      </TouchableOpacity>
    </View>
  );
};
