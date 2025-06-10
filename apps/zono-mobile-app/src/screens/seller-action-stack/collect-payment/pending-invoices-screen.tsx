import React, { FC, useState } from 'react';
import { View } from 'react-native';
import {
  ChannelDetails,
  getAllSelectedItems,
  getCurrentChannel,
  store,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  GradientButton,
  PaymentInvoiceView,
  ScreenWrapper,
  SellerActionStackNavProps,
  Strings,
  colors,
  globalStyles,
  Text,
  ZONOAPPROUTES,
  SearchableHeader,
} from '@zonofi/zono-app';
import { isEmpty } from 'lodash';
import { isIos } from '@zonofi/common';

export const PendingInvoicesScreen: FC<
  SellerActionStackNavProps<'PendingInvoicesScreen'>
> = ({ navigation, route }) => {
  const { isEdit, paymentId, customerId } = route?.params || {};
  const channel = getCurrentChannel(store.getState()) as ChannelDetails;
  const { channelName } = channel || {};
  const allSelectedPendingInvoices = useAppSelector(getAllSelectedItems);

  const [showSearch, setShowSearch] = useState(false);
  const onBackPress = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  const handleContinuePress = () => {
    navigation.navigate(ZONOAPPROUTES.COLLECT_PAYMENT_SCREEN, {
      isEditMode: isEdit,
      paymentId: paymentId,
    });
  };

  return (
    <ScreenWrapper
      containerStyle={[
        globalStyles.justifyContentSpcbtwn,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <SearchableHeader
        headerText={Strings.SELECT_INVOICES}
        onCrossPress={onBackPress}
        subHeaderText={channelName}
        onSearchClick={() => setShowSearch(!showSearch)}
        placeholder={Strings.SEARCH_INVOICES}
        showSearch={showSearch}
        showCrossButton
      />
      <View style={[globalStyles.mT20, globalStyles.pH12, globalStyles.mB6]}>
        <Text
          style={[
            globalStyles.ttHovesRegular12,
            { color: colors['lightTheme'].darkGrey },
          ]}
        >
          {Strings.SELECT_BELOW_INVOICES}
        </Text>
      </View>

      <PaymentInvoiceView
        screen="invoice"
        shimmerHeight={ACTUAL_HEIGHT * 0.2}
        shimmerWidth={ACTUAL_WIDTH * 0.9}
        filterPending
        customer_Id={customerId}
      />

      <View
        style={[
          globalStyles.posAbsolute,
          isIos() ? globalStyles.posBottom0 : globalStyles.posBottom12,
          globalStyles.posLeft10,
          globalStyles.posRight10,
        ]}
      >
        <GradientButton
          onPress={handleContinuePress}
          text={Strings.CONTINUE}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={isEmpty(allSelectedPendingInvoices)}
        />
      </View>
    </ScreenWrapper>
  );
};
