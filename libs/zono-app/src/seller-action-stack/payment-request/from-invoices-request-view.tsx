import React, { useEffect } from 'react';
import { View, Text } from 'react-native';
import moment from 'moment';
import { PaymentInvoiceView } from './payment-invoice-view';
import {
  Invoice,
  dispatch,
  getAllSelectedItems,
  updateAllSelectedItem,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import {
  AnimatedSearchBar,
  GradientButton,
  Strings,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';

interface FromInvoicesRequestViewProps {
  navigation: any;
  channelName?: string;
}

export const FromInvoicesRequestView: React.FC<
  FromInvoicesRequestViewProps
> = ({ navigation, channelName }) => {
  
  useEffect(() => {
    dispatch(updateAllSelectedItem({}));
  }, []);

  const [dateRange, setDateRange] = React.useState<{
    startDate: string;
    endDate: string;
  }>({
    startDate: moment().subtract(30, 'days').toString(),
    endDate: moment().endOf('day').add(1, 'days').toString(),
  });
  const allSelectedItems = useAppSelector(getAllSelectedItems);

  const handleContinuePress = () => {
    navigation.navigate(ZONOAPPROUTES.PAYMENT_FROM_INVOICES_SCREEN, {
      data: allSelectedItems,
      channelName: channelName,
    });
  };

  const handlePaymentInvoicePress = (item: Invoice) => {
    dispatch(updateAllSelectedItem(item));
  };

  return (
    <View style={[globalStyles.flex1]}>
      <View style={{ backgroundColor: colors['lightTheme'].white }}>
        <AnimatedSearchBar
          placeholder={Strings.SEARCH}
          hideCancel
          showSearchIcon
          onChangeText={() => {}}
          placeholderTextColor={colors['lightTheme'].textSecondary}
          placeHolderStyle={[
            globalStyles.ttHovesMedium16,
            globalStyles.pL10,
            { color: colors['lightTheme'].textSecondaryGRey },
          ]}
        />
      </View>

      <View style={[globalStyles.pH16, globalStyles.pT24, globalStyles.mB8]}>
        <Text
          style={[
            globalStyles.ttHovesRegular12,
            {
              color: colors['lightTheme'].darkGrey,
            },
          ]}
        >
          {Strings.SELECT_BELOW_PENDING_INVOICES}
        </Text>
      </View>
      <PaymentInvoiceView
        dateRange={dateRange}
        screen={'payment'}
        onPaymentInvoicePress={handlePaymentInvoicePress}
      />
      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posBottom10,
          globalStyles.posLeft10,
          globalStyles.posRight10,
        ]}
      >
        <GradientButton
          onPress={handleContinuePress}
          text={Strings.CONTINUE}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={isEmpty(allSelectedItems)}
        />
      </View>
    </View>
  );
};
