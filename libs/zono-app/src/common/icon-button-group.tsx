import { View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Strings } from '../constants';
import { globalStyles, colors } from '../styles';
import { IconWithTextButton } from './icon-with-text-button';

interface IconButtonGroupProps {
  onFirstItemPress?: () => void;
  isReturn?: boolean;
}
export const IconButtonGroup: React.FC<IconButtonGroupProps> = ({
  onFirstItemPress,
  isReturn = false,
}) => {
  return (
    <View
      style={[
        globalStyles.borderRd8,
        globalStyles.mH12,
        globalStyles.pV16,
        globalStyles.pH20,
        globalStyles.flexRowAlCenterJcSpaceBetn,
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
        textColor={colors['lightTheme'].crayolaBlue}
        text={isReturn ? Strings.PRINT_RETURN : Strings.VIEW_INV}
        icon={
          <Icon
            type={isReturn ? 'feather' : 'ionicon'}
            name={isReturn ? 'printer' : 'eye-outline'}
            color={colors['lightTheme'].crayolaBlue}
            size={20}
          />
        }
        iconBackgroundColor={colors['lightTheme'].brandiesBlue10PercentOpacity}
      />
      <IconWithTextButton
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
