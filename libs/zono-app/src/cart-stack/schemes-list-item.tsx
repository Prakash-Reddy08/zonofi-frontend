import { Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';

interface SchemesListItemProps {
  qty: number;
  discount: number;
  dateRange: string;
  schemeCode: string;
  infoText: string;
  index: number;
  dataLength: number;
}

export const SchemesListItem: React.FC<SchemesListItemProps> = ({
  dateRange,
  discount,
  infoText,
  qty,
  schemeCode,
  index,
  dataLength,
}) => {
  return (
    <View>
      <View style={[globalStyles.flexRowAlCenter]}>
        <Text
          style={[
            globalStyles.poppinSemiBold14,
            globalStyles.mR8,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {Strings.BUY_X_GET_Y_PERCENT_OFF.replace('X', qty.toString()).replace(
            'Y',
            discount.toString()
          )}
        </Text>
        <Icon
          type="material-community"
          name="sale"
          color={colors['lightTheme'].burntUmber}
          size={15}
        />
      </View>
      <View style={[globalStyles.flexRowAlCenter, globalStyles.mV5]}>
        <Text
          style={[
            globalStyles.poppinBold10,
            { color: colors['lightTheme'].cashyGreen },
          ]}
        >
          {Strings.ACTV}
        </Text>
        <Icon
          name="dot-single"
          type="entypo"
          color={colors['lightTheme'].black}
        />
        <Text
          style={[
            globalStyles.poppinMedium10,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {dateRange}
        </Text>
        <Icon
          name="dot-single"
          type="entypo"
          color={colors['lightTheme'].black}
        />
        <Text
          style={[
            globalStyles.poppinMedium10,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {`${Strings.SCHEME_CODE} ${schemeCode}`}
        </Text>
      </View>
      <Text
        style={[
          globalStyles.poppinRegular12,
          { color: colors['lightTheme'].grey },
        ]}
      >
        {infoText}
      </Text>
      {!(index === dataLength - 1) && (
        <Divider
          style={[globalStyles.divider, globalStyles.mT16, globalStyles.mB16]}
        />
      )}
    </View>
  );
};
