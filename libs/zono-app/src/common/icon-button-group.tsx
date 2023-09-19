import { View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Strings } from '../constants';
import { globalStyles, colors } from '../styles';
import { IconWithTextButton } from './icon-with-text-button';

interface IconButtonGroupProps {
  onFirstItemPress?: () => void;
  onSecondItemPress?: () => void;
}
export const IconButtonGroup: React.FC<IconButtonGroupProps> = ({
  onFirstItemPress,
  onSecondItemPress,
}) => {
  return (
    <View
      style={[
        globalStyles.borderRd8,
        globalStyles.mH12,
        globalStyles.pV16,
        globalStyles.pH20,
        globalStyles.flexRowAlCenterJcSpaceAr,
        { backgroundColor: colors['lightTheme'].secondary },
      ]}
    >
      <IconWithTextButton
        onPress={onFirstItemPress}
        textColor={colors['lightTheme'].milkChocolate}
        text={Strings.STATUS_HIST}
        icon={
          <Icon
            type="ionicon"
            name="document-text-outline"
            color={colors['lightTheme'].milkChocolate}
            size={20}
          />
        }
        iconBackgroundColor={colors['lightTheme'].antiqueWhite}
      />
      <IconWithTextButton
        onPress={onSecondItemPress}
        textColor={colors['lightTheme'].palmLeaf}
        text={Strings.SAVE_INV}
        icon={
          <Icon
            type="antdesign"
            name="download"
            color={colors['lightTheme'].palmLeaf}
            size={20}
          />
        }
        iconBackgroundColor={colors['lightTheme'].nyanza}
      />
    </View>
  );
};
