import React, { FC, useState } from 'react';
import { View, Text } from 'react-native';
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
import { Divider } from 'react-native-paper';
import { isEmpty } from 'lodash';
import { SellerActionStackNavProps } from 'apps/zono-mobile-app/src/navigation';

export const InvoicesListScreen: FC<
  SellerActionStackNavProps<'InvoicesListScreen'>
> = ({ navigation }) => {
  const channel = useAppSelector(getCurrentChannel);
  const { channelName } = channel || {};

  const [totalInvoices, setTotalInvoices] = useState<number>(0);
  const [allItems, setAllItems] = useState<Invoice[]>([]);

  const handleContinuePress = () => {
    navigation.navigate(ZONOAPPROUTES.INVOICE_PREVIEW_SCREEN, {
      data: allItems,
      channel: channel,
    });
  };

  const handleSearchModalPress = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.INVOICE_LIST_SEARCH_SCREEN, {
      allItems,
      handlePaymentInvoicePress,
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
        onSearchClick={handleSearchModalPress}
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
          {`${allItems.length}/${totalInvoices} ${Strings.INVOICE_SELECTED}`}
        </Text>
      </View>

      <PaymentInvoiceView
        screen={'invoice'}
        onTotalInvoicesUpdate={(val) => setTotalInvoices(val)}
        requiredThirdSection={<></>}
        shimmerHeight={ACTUAL_HEIGHT * 0.2}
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
