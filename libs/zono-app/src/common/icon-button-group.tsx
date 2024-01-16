import { View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Strings } from '../constants';
import { globalStyles, colors } from '../styles';
import { IconWithTextButton } from './icon-with-text-button';
import { OrderVariants } from '../types';

interface IconButtonGroupProps {
  onFirstItemPress?: () => void;
  firstItemDisabled?: boolean;
  onSecondItemPress?: () => void;
  secondItemDisabled?: boolean;
  type?: OrderVariants;
}
export const IconButtonGroup: React.FC<IconButtonGroupProps> = ({
  onFirstItemPress,
  firstItemDisabled = false,
  onSecondItemPress,
  secondItemDisabled = false,
  type = 'invoices',
}) => {
  const getText = (type) => {
    switch (type) {
      case OrderVariants.INVOICES:
        return Strings.SAVE_INV;
      case OrderVariants.ORDERS:
        return Strings.SAVE_ORDER_SUMMARY;
      case OrderVariants.PO:
        return Strings.SAVE_ORDER_SUMMARY;
      case OrderVariants.RETURNS:
        return Strings.SAVE_RETURNS;
      default:
        return Strings.SAVE;
    }
  };

  return (
    <View
      style={[
        globalStyles.borderRd8,
        globalStyles.mH12,
        globalStyles.pV16,
        globalStyles.pH20,
        globalStyles.flexRowAlCenterJcSpaceAr,

        globalStyles.shadowGrey90Effect,
        { backgroundColor: colors['lightTheme'].secondary },
      ]}
    >
      {!firstItemDisabled && (
        <IconWithTextButton
          onPress={onFirstItemPress}
          textColor={colors['lightTheme'].milkChocolate}
          text={Strings.STATUS_HIST}
          disabled={firstItemDisabled}
          icon={
            <Icon
              type="ionicon"
              name="document-text-outline"
              color={
                firstItemDisabled
                  ? colors['lightTheme'].grey
                  : colors['lightTheme'].milkChocolate
              }
              size={20}
            />
          }
          iconBackgroundColor={colors['lightTheme'].antiqueWhite}
        />
      )}
      <IconWithTextButton
        onPress={onSecondItemPress}
        textColor={colors['lightTheme'].palmLeaf}
        text={getText(type)}
        disabled={secondItemDisabled}
        icon={
          <Icon
            type="antdesign"
            name="download"
            color={
              secondItemDisabled
                ? colors['lightTheme'].grey
                : colors['lightTheme'].palmLeaf
            }
            size={20}
          />
        }
        iconBackgroundColor={colors['lightTheme'].nyanza}
      />
    </View>
  );
};
