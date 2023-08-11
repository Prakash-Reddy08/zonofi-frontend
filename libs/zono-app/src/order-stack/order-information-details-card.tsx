import { TouchableOpacity, View, Text } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import { HeaderWithSub } from '../bottom-navigation-stack';
import { Strings } from '../constants';
import { OrderLedgerAccordion } from './order-ledger-accordion';

interface OrderInformationDetailsCardProps {}
export const OrderInformationDetailsCard: React.FC<
  OrderInformationDetailsCardProps
> = () => {
  return (
    <View
      style={[
        globalStyles.borderRd8,
        globalStyles.mH12,
        globalStyles.pV16,
        globalStyles.pH12,
        globalStyles.mV12,
        { backgroundColor: colors['lightTheme'].secondary },
      ]}
    >
      <View style={[globalStyles.flexRowAlCenter]}>
        <View style={[globalStyles.flex1]}>
          <HeaderWithSub
            header={Strings.ORDER_DATE_X.replace('X', '27/04/2023')}
            sub="#4IXIYFH"
            subColor={colors['lightTheme'].crayolaBlue}
            subFontStyle={globalStyles.poppinSemiBold16}
            subPositionEnd={false}
          />
          <View style={[globalStyles.flexRowAlCenter, globalStyles.mT4]}>
            <Text
              style={[
                globalStyles.poppinMedium10,
                { color: colors['lightTheme'].grey },
              ]}
            >
              {Strings.ORDER_BY}
            </Text>

            <TouchableOpacity
              style={[globalStyles.flexRowAlCenter, globalStyles.mL4]}
            >
              <Text
                style={[
                  globalStyles.poppinSemiBold10,
                  { color: colors['lightTheme'].brandiesBlue },
                ]}
              >
                Ojaswini Kurabar
              </Text>
              <Icon
                name="right"
                type="antdesign"
                size={10}
                color={colors['lightTheme'].brandiesBlue}
              />
            </TouchableOpacity>
          </View>
        </View>

        <View style={[globalStyles.flex1]}>
          <HeaderWithSub
            header={Strings.PO_NUMBER}
            sub="TNQ9Y6M2NK"
            subFontStyle={globalStyles.poppinMedium16}
            subPositionEnd={false}
          />
          <TouchableOpacity
            style={[globalStyles.flexRowAlCenter, globalStyles.mT4]}
          >
            <Text
              style={[
                globalStyles.poppinSemiBold10,
                { color: colors['lightTheme'].brandiesBlue },
              ]}
            >
              {Strings.VIEW_PO_DETAILS}
            </Text>
            <Icon
              name="right"
              type="antdesign"
              size={10}
              color={colors['lightTheme'].brandiesBlue}
            />
          </TouchableOpacity>
        </View>
      </View>
      <Divider
        style={[globalStyles.divider, globalStyles.mT20, globalStyles.mB20]}
      />
      <View style={[globalStyles.flexRowAlCenterJcSpaceEve]}>
        <HeaderWithSub
          header={Strings.CO_NUM}
          sub="0HURVS0J0J"
          subFontStyle={globalStyles.poppinMedium16}
          subPositionEnd={false}
        />
        <HeaderWithSub
          header={Strings.SKU_COUNT}
          sub="65"
          subFontStyle={globalStyles.poppinMedium16}
          subPositionEnd={false}
        />
        <HeaderWithSub
          header={Strings.NET_ORDER_AMT}
          sub="₹4,59,000"
          subFontStyle={globalStyles.poppinMedium16}
          subPositionEnd={false}
        />
      </View>
      <View style={[globalStyles.flexRowAlCenterJcSpaceEve, globalStyles.mT20]}>
        <HeaderWithSub
          header={Strings.INVOICE_NUMBER}
          sub="0HURVS0J0J"
          subFontStyle={globalStyles.poppinMedium16}
          subPositionEnd={false}
        />
        <HeaderWithSub
          header={Strings.INVD_SKUS}
          sub="65"
          subFontStyle={globalStyles.poppinMedium16}
          subPositionEnd={false}
        />
        <HeaderWithSub
          header={Strings.INVD_AMT}
          sub="₹4,59,000"
          subFontStyle={globalStyles.poppinMedium16}
          subPositionEnd={false}
        />
      </View>
      <Divider style={[globalStyles.divider, globalStyles.mT20]} />
      <OrderLedgerAccordion />
    </View>
  );
};
