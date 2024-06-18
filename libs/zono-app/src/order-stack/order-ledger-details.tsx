import { Text, TextStyle, View, ViewStyle } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { Divider } from 'react-native-paper';
import { getFormattedAmount } from '@zonofi/common';
import { HeaderWithSub } from '../bottom-navigation-stack';
import { StyleProp } from 'react-native';

interface OrderLedgerDetailsProps {
  legderData: {
    totalOrderValue: number;
    schemeSavings: number;
    grossOrderValue: number;
    netOrderValue: number;
    tax: number;
  };
  isShowDivider?: boolean;
  headerTextStyle?: StyleProp<TextStyle>;
  dividerStyle?: StyleProp<ViewStyle>;
}

export const OrderLedgerDetails: React.FC<OrderLedgerDetailsProps> = ({
  legderData,
  isShowDivider = true,
  headerTextStyle,
  dividerStyle,
}) => {
  return (
    <View>
      <Text
        style={[
          globalStyles.ttHovesDemiBold10,
          globalStyles.pV20,
          { color: colors['lightTheme'].textPrimary },
          headerTextStyle,
        ]}
      >
        {Strings.ORDER_SUMMARY}
      </Text>

      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
        <View style={[globalStyles.flexColumnAlFlexStart]}>
          <HeaderWithSub
            header={Strings.ORDER_AMOUNT}
            sub={getFormattedAmount(legderData.totalOrderValue)}
            subFontStyle={globalStyles.ttHovesMedium14}
          />
          <HeaderWithSub
            header={Strings.TAX}
            sub={getFormattedAmount(Number(legderData.tax))}
            subFontStyle={globalStyles.ttHovesMedium14}
            subColor={colors['lightTheme'].danger}
            containerStyle={[globalStyles.mT20]}
            isAmount={true}
          />
        </View>
        <View style={[globalStyles.flexColumnAlFlexStart]}>
          <HeaderWithSub
            header={Strings.SCHEME_SAV}
            sub={getFormattedAmount(legderData.schemeSavings)}
            subColor={colors['lightTheme'].cashyGreen}
            subFontStyle={globalStyles.ttHovesMedium14}
          />
          <HeaderWithSub
            header={Strings.NET_ORD_VAL}
            sub={getFormattedAmount(Number(legderData.netOrderValue))}
            subFontStyle={globalStyles.ttHovesMedium14}
            isAmount={true}
            containerStyle={[globalStyles.mT20]}
          />
        </View>
        <View style={[{ alignSelf: 'flex-start' }]}>
          <HeaderWithSub
            header={Strings.GROSS_AMOUNT}
            sub={getFormattedAmount(legderData.grossOrderValue)}
            subFontStyle={globalStyles.ttHovesMedium14}
          />
        </View>
      </View>
      {isShowDivider && (
        <Divider
          style={[
            globalStyles.divider,
            globalStyles.mV16,
            globalStyles.mB2,
            dividerStyle,
          ]}
        />
      )}
    </View>
  );
};
