import React from 'react';
import { View, Text } from 'react-native';
import { AnimatedSearchBar, GradientButton } from '../common';
import { Strings, ZONOAPPROUTES } from '../constants';
import { colors, globalStyles } from '../styles';
import moment from 'moment';
import { PaymentInvoiceView } from './payment-invoice-view';
import { Invoice } from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';

interface FromInvoicesRequestViewProps {
  navigation: any;
  channelName?: string;
}

export const FromInvoicesRequestView: React.FC<
  FromInvoicesRequestViewProps
> = ({ navigation, channelName }) => {
  const [dateRange, setDateRange] = React.useState<{
    startDate: string;
    endDate: string;
  }>({
    startDate: moment().subtract(30, 'days').toString(),
    endDate: moment().endOf('day').add(1, 'days').toString(),
  });

  const [allItems, setAllItems] = React.useState<Invoice[]>([]);

  const handleAllItemsUpdate = (updatedItems: Invoice[]) => {
    setAllItems(updatedItems);
  };

  const handleContinuePress = () => {
    navigation.navigate(ZONOAPPROUTES.PAYMENT_FROM_INVOICES_SCREEN, {
      data: allItems,
      channelName: channelName,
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
        onAllItemsUpdate={handleAllItemsUpdate}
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
