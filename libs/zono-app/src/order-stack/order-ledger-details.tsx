import { TextStyle, View, ViewStyle } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { Divider } from 'react-native-paper';
import { getFormattedAmount } from '@zonofi/common';
import {
  HeaderWithSub,
  ThreeVerticalSectionsCard,
} from '../bottom-navigation-stack';
import { StyleProp } from 'react-native';
import { Text } from '../common';

interface OrderLedgerDetailsProps {
  legderData: {
    totalOrderValue: number;
    schemeSavings: number;
    grossOrderValue: number;
    netOrderValue: number;
    tax: number;
    skuCount?: number;
  };
  isShowDivider?: boolean;
  headerTextStyle?: StyleProp<TextStyle>;
  dividerStyle?: StyleProp<ViewStyle>;
  isShowOrderSummaryText?: boolean;
}

export const OrderLedgerDetails: React.FC<OrderLedgerDetailsProps> = ({
  legderData,
  isShowDivider = true,
  isShowOrderSummaryText = true,
  headerTextStyle,
  dividerStyle,
}) => {
  return (
    <View style={[globalStyles.gap20]}>
      {isShowOrderSummaryText && (
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            { color: colors['lightTheme'].textPrimary },
            headerTextStyle,
          ]}
        >
          {Strings.ORDER_SUMMARY}
        </Text>
      )}
      <ThreeVerticalSectionsCard
        isShowDefaultContainerStyle={false}
        containerStyles={[
          globalStyles.gap16,
          {
            marginVertical: 0,
          },
        ]}
        firstSection={
          <View style={[globalStyles.flexRow]}>
            <HeaderWithSub
              containerStyle={globalStyles.flex1}
              header={Strings.ORDER_AMOUNT}
              sub={getFormattedAmount(legderData.totalOrderValue)}
              subFontStyle={globalStyles.ttHovesMedium14}
            />
            <HeaderWithSub
              containerStyle={globalStyles.flex1}
              header={Strings.SCHEME_SAV}
              sub={`- ${getFormattedAmount(legderData.schemeSavings)}`}
              subColor={colors['lightTheme'].cashyGreen}
              subFontStyle={globalStyles.ttHovesMedium14}
            />
            <HeaderWithSub
              containerStyle={globalStyles.flex1}
              header={Strings.GROSS_AMOUNT}
              sub={getFormattedAmount(legderData.grossOrderValue)}
              subFontStyle={globalStyles.ttHovesMedium14}
            />
          </View>
        }
        secondSection={
          <View style={[globalStyles.flexRow]}>
            <HeaderWithSub
              containerStyle={globalStyles.flex1}
              header={Strings.TAX}
              sub={`+ ${getFormattedAmount(Number(legderData.tax))}`}
              subFontStyle={globalStyles.ttHovesMedium14}
              subColor={colors['lightTheme'].danger}
              isAmount={true}
            />
            <HeaderWithSub
              containerStyle={globalStyles.flex1}
              header={Strings.NET_ORD_VAL}
              sub={getFormattedAmount(Number(legderData.netOrderValue))}
              subFontStyle={globalStyles.ttHovesMedium14}
              isAmount={true}
            />
            {legderData.skuCount ? (
              <HeaderWithSub
                containerStyle={globalStyles.flex1}
                header={Strings.SKU_COUNT}
                sub={legderData.skuCount?.toString() ?? '-'}
                subFontStyle={globalStyles.ttHovesMedium14}
                isAmount={false}
              />
            ) : (
              <View style={globalStyles.flex1} />
            )}
          </View>
        }
      />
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
