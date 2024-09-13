import { TouchableOpacity, View } from 'react-native';
import { GradientButton, Text } from '../common';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import React, { useMemo } from 'react';
import { getFormattedAmount } from '@zonofi/common';
import { LedgerEntry } from '../order-stack';
import { Divider } from 'react-native-paper';
import { ACTUAL_WIDTH, Strings, ZONOAPPROUTES } from '../constants';
import _ from 'lodash';
import { AppName, ImportSourceEnum } from '../types';
import {
  getActivePoOrderFiles,
  getSelectedPos,
  getTabsCurrentIndex,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import UltimateConfig from 'react-native-ultimate-config';

interface OrderDetailsAccordionProps {
  legderData: {
    totalOrderValue: number;
    schemeSavings: number;
    grossOrderValue: number;
    netOrderValue: number;
    tax: number;
  };
  onPress?: () => void;
}

export const OrderDetailsAccordion: React.FC<OrderDetailsAccordionProps> = ({
  legderData,
  onPress,
}) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [more, setMore] = React.useState(true);

  const netOrderValue = getFormattedAmount(legderData.netOrderValue).split('.');

  const handleToggle = () => {
    setIsOpen(!isOpen);
    setMore(!more);
  };

  return (
    <>
      <View
        style={[
          globalStyles.flexRowAlCenterJcCenter,
          globalStyles.alignItemsCenter,
          globalStyles.pB10,
        ]}
      >
        <View style={[globalStyles.flexRowAlCenterJcCenter]}>
          <View style={[globalStyles.flexRowAlCenter, globalStyles.mR8]}>
            <Text
              style={[
                globalStyles.ttHovesRegular10,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {`${Strings.NET_ORD_VAL}: `}
              <Text
                style={[
                  globalStyles.ttHovesDemiBold10,
                  { color: colors['lightTheme'].textPrimary },
                ]}
              >
                {netOrderValue[0]}
                <Text style={[globalStyles.ttHovesDemiBold10]}>
                  {netOrderValue[1] ? `.${netOrderValue[1]}` : Strings.DECIMAL}
                </Text>
              </Text>
            </Text>
          </View>
          <TouchableOpacity
            onPress={handleToggle}
            style={[globalStyles.flexRowAlCenter]}
          >
            <Text
              style={[
                globalStyles.ttHovesMedium10,
                {
                  color: colors['lightTheme'].brandiesBlue,
                },
              ]}
            >
              {`·  ${Strings.VIEW_BREAKUP}`}
            </Text>
            <View style={[globalStyles.mL2]}>
              <Icon
                name="down"
                type="antdesign"
                color={colors['lightTheme'].textFour}
                size={12}
                style={{ transform: [{ rotate: isOpen ? '180deg' : '0deg' }] }}
              />
            </View>
          </TouchableOpacity>
        </View>
      </View>
      {isOpen && (
        <View style={[globalStyles.pH12, globalStyles.pB2]}>
          <Divider style={[globalStyles.divider, globalStyles.mV5]} />
          <LedgerEntry
            amount={getFormattedAmount(legderData.totalOrderValue)}
            entry={Strings.TOTAL_ORDER_VAL}
            amountStyle={[globalStyles.ttHovesMedium14]}
            entryFontStyle={[
              globalStyles.ttHovesMedium14,
              { color: colors['lightTheme'].textPrimary },
            ]}
          />
          <LedgerEntry
            amount={getFormattedAmount(legderData.schemeSavings)}
            entry={Strings.SCHEME_SAV}
            amountStyle={[globalStyles.ttHovesRegular14]}
            entryFontStyle={[
              globalStyles.ttHovesMedium14,
              { color: colors['lightTheme'].textPrimary },
            ]}
            credit
          />
          <LedgerEntry
            amount={getFormattedAmount(legderData.grossOrderValue)}
            entry={Strings.GROSS_ORD_VAL}
            amountStyle={[globalStyles.ttHovesDemiBold14]}
            entryFontStyle={[
              globalStyles.ttHovesMedium14,
              { color: colors['lightTheme'].textPrimary },
            ]}
            equal
          />
          <Divider style={[globalStyles.divider, globalStyles.mV5]} />
          <LedgerEntry
            amount={getFormattedAmount(legderData.tax)}
            entry={Strings.TAX}
            amountStyle={[globalStyles.ttHovesMedium14]}
            entryFontStyle={[
              globalStyles.ttHovesMedium14,
              { color: colors['lightTheme'].textPrimary },
            ]}
          />
        </View>
      )}
      <View style={[globalStyles.pB10, globalStyles.flexRowAlCenterJcCenter]}>
        <CheckoutButton onPress={onPress} />
      </View>
    </>
  );
};

interface CheckoutButtonProps {
  onPress: () => void;
}

const CheckoutButton: React.FC<CheckoutButtonProps> = ({ onPress }) => {
  const currentTabConfig = useAppSelector(getTabsCurrentIndex);

  const currentTabIndex = currentTabConfig[ZONOAPPROUTES.CART_SCREEN];
  const selectedPos = useAppSelector(getSelectedPos);
  const cartData = useAppSelector(getActivePoOrderFiles);

  const disableCheckout = useMemo(() => {
    const isManualOrdersEmpty = _.isEmpty(
      cartData
        ?.filter((x) => x.importSource === ImportSourceEnum.MANUAL)
        ?.flatMap((x) => x.lines)
    );
    return currentTabIndex === 0 ? isManualOrdersEmpty : _.isEmpty(selectedPos);
  }, [cartData, selectedPos, currentTabIndex]);

  return (
    <GradientButton
      onPress={onPress}
      text={Strings.CHECK_OUT}
      containerStyle={[
        UltimateConfig.APP === AppName.PHARMCONNECT
          ? globalStyles.pV20
          : globalStyles.pV16,
        globalStyles.mL4,
        UltimateConfig.APP === AppName.PHARMCONNECT
          ? globalStyles.borderRd8
          : globalStyles.borderRd10,
        globalStyles.alignItemsCenter,
        {
          width: ACTUAL_WIDTH * 0.95,
        },
      ]}
      gradientColor={Object.values(colors['lightTheme'].shadowGreenGradient)}
      textStyle={[
        globalStyles.ttHovesBold16,
        globalStyles.textAlignCenter,
        { color: colors['lightTheme'].textTertiary },
      ]}
      disabled={disableCheckout}
    />
  );
};
