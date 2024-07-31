import React, { FC, useState } from 'react';
import { View, Text } from 'react-native';
import { SellerActionStackNavProps } from '../../navigation';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  GradientButton,
  PaymentInvoiceView,
  Strings,
  TopHeader,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import {
  Invoice,
  getCurrentChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { Divider } from 'react-native-paper';
import { isEmpty } from 'lodash';

export const InvoicesListScreen: FC<
  SellerActionStackNavProps<'InvoicesListScreen'>
> = ({ navigation, route }) => {
  const channel = useAppSelector(getCurrentChannel);
  const { channelName } = channel || {};

  const [allItems, setAllItems] = useState<Invoice[]>([]);
  const [totalInvoices, setTotalInvoices] = useState<number>(0);
  const [dateRange, setDateRange] = useState<{
    startDate: string;
    endDate: string;
  }>({
    startDate: moment().subtract(30, 'days').toString(),
    endDate: moment().endOf('day').add(1, 'days').toString(),
  });

  const handleAllItemsUpdate = (updatedItems: Invoice[]) => {
    setAllItems(updatedItems);
  };

  const handleContinuePress = () => {
    navigation.navigate(ZONOAPPROUTES.INVOICE_PREVIEW_SCREEN, {
      data: allItems,
      channelName: channelName,
    });
  };

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.mB12,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={Strings.SEND_INVOICE}
        onGoBack={navigation.canGoBack && navigation.goBack}
        subHeaderText={`${Strings.THREADS} / ${channelName}`}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.7}
        truncateText={false}
        showActions
        onSearchClick={() => {}}
      />
      <Divider style={[globalStyles.divider]} />
      <View
        style={[
          globalStyles.pV13,
          {
            backgroundColor: colors['lightTheme'].white,
          },
          globalStyles.mB10,
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesMedium14,
            globalStyles.pH16,
            {
              color: colors['lightTheme'].black,
            },
          ]}
        >
          {`${allItems.length}/${totalInvoices} Invoices selected`}
        </Text>
      </View>

      <PaymentInvoiceView
        dateRange={dateRange}
        screen={'payment'}
        onAllItemsUpdate={handleAllItemsUpdate}
        onTotalInvoicesUpdate={(val) => setTotalInvoices(val)}
        requiredThirdSection={<></>}
        shimmerHeight={ACTUAL_HEIGHT * 0.2}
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
