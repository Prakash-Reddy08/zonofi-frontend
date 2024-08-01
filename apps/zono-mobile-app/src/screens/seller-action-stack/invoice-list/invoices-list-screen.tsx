import React, { FC, useEffect, useState } from 'react';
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
  TrackEventType,
  dispatch,
  getAllSelectedItems,
  getCurrentChannel,
  updateAllSelectedItem,
  useAppSelector,
  useSendInvoices,
} from '@zonofi/seller-rtk-store';
import { Divider } from 'react-native-paper';
import { isEmpty } from 'lodash';
import { SellerActionStackNavProps } from 'apps/zono-mobile-app/src/navigation';

export const InvoicesListScreen: FC<
  SellerActionStackNavProps<'InvoicesListScreen'>
> = ({ navigation, route }) => {
  const [totalItems, setTotalItems] = useState<number>(0);
  const channel = useAppSelector(getCurrentChannel);
  const { channelName } = channel || {};
  const allSelectedItems = useAppSelector(getAllSelectedItems);
  const { screenName } = route.params;

  useEffect(() => {
    if (screenName === ZONOAPPROUTES.CONVERSATION_SCREEN) {
      dispatch(updateAllSelectedItem({}));
    }
  }, [screenName]);

  const { handleSentPress } = useSendInvoices({
    allSelectedItems,
    navigation,
    successScreen: ZONOAPPROUTES.CONVERSATION_SCREEN,
    trackeventType: TrackEventType.SEND_INVOICES,
  });

  const handleContinuePress = () => {
    navigation.navigate(ZONOAPPROUTES.INVOICE_PREVIEW_SCREEN, {
      data: allSelectedItems,
      channel: channel,
      handleSentPress,
    });
  };

  const handleSearchModalPress = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.INVOICE_LIST_SEARCH_SCREEN, {
      handlePaymentInvoicePress,
    });
  };

  const handlePaymentInvoicePress = (item: Invoice) => {
    dispatch(updateAllSelectedItem(item));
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
          {`${allSelectedItems.length}/${totalItems} ${Strings.INVOICE_SELECTED}`}
        </Text>
      </View>

      <PaymentInvoiceView
        screen={'invoice'}
        onTotalInvoicesUpdate={(val) => setTotalItems(val)}
        requiredThirdSection={<></>}
        shimmerHeight={ACTUAL_HEIGHT * 0.2}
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
