import React from 'react';
import { View, Text } from 'react-native';
import moment from 'moment';
import { PaymentInvoiceView } from './payment-invoice-view';
import { Invoice } from '@zonofi/seller-rtk-store';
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
  const [allItems, setAllItems] = React.useState<Invoice[]>([]);
  const [dateRange, setDateRange] = React.useState<{
    startDate: string;
    endDate: string;
  }>({
    startDate: moment().subtract(30, 'days').toString(),
    endDate: moment().endOf('day').add(1, 'days').toString(),
  });

  const handleContinuePress = () => {
    navigation.navigate(ZONOAPPROUTES.PAYMENT_FROM_INVOICES_SCREEN, {
      data: allItems,
      channelName: channelName,
    });
  };

  const handlePaymentInvoicePress = (item: Invoice) => {
    setAllItems((prevItems) => {
      const itemExists = prevItems.some(
        (existingItem) => existingItem.id === item.id
      );
      const updatedItems = itemExists
        ? prevItems.filter((existingItem) => existingItem.id !== item.id)
        : [...prevItems, item];
      return updatedItems;
    });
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
        allItems={allItems}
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
          disabled={isEmpty(allItems)}
        />
      </View>
    </View>
  );
};
