import React, { FC, useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  ErrorVariants,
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
  MessagePayload,
  MessageType,
  TrackEventType,
  dispatch,
  getAllSelectedItems,
  getCurrentChannel,
  getUserData,
  showToast,
  updateAllSelectedItem,
  updateLoaderState,
  useAppSelector,
  useTrackEventMutation,
} from '@zonofi/seller-rtk-store';
import { Divider } from 'react-native-paper';
import { isEmpty } from 'lodash';
import { SellerActionStackNavProps } from 'apps/zono-mobile-app/src/navigation';
import { usePublishMessage } from '@zonofi/pubnub-common';
import moment from 'moment';
import uuid from 'react-native-uuid';

export const InvoicesListScreen: FC<
  SellerActionStackNavProps<'InvoicesListScreen'>
> = ({ navigation }) => {
  const channel = useAppSelector(getCurrentChannel);
  const { channelName } = channel || {};

  useEffect(() => {
    dispatch(updateAllSelectedItem({}));
  }, []);

  const [totalItems, setTotalItems] = useState<number>(0);
  const allSelectedItems = useAppSelector(getAllSelectedItems);
  const { publishMessage } = usePublishMessage();
  const userDetails = useAppSelector(getUserData);
  const [trackEventAPI] = useTrackEventMutation();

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

  const handleSentPress = async () => {
    dispatch(updateLoaderState(true));
    const messageId = uuid.v4() as string;
    const messageData = allSelectedItems.map((invoice) => {
      const { id, docNumber, dueDate, invoiceAmount, docs } = invoice;
      return {
        id,
        docNumber,
        dueDate,
        invoiceAmount,
        docs,
      };
    });

    const message: MessagePayload = {
      cId: channel?.id,
      sId: userDetails?.id,
      type: MessageType.INVOICE_LIST,
      _id: messageId,
      cAt: moment().valueOf(),
      user: {
        lName: userDetails?.lastName,
        fName: userDetails?.firstName,
        mbl: userDetails?.mobile,
        email: userDetails?.email,
        id: userDetails?.id,
      },
      chnType: channel?.channelType,
      _v: 2,
      data: messageData,
    };

    await publishMessage(channel?.id, message, userDetails?.id)
      .then(() => {
        trackEventAPI({ eventType: TrackEventType.SEND_INVOICES });
        dispatch(updateLoaderState(false));
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.CONVERSATION_SCREEN);
      })
      .catch(() => {
        dispatch(updateLoaderState(false));
        dispatch(
          showToast({
            canDisplay: true,
            message: 'Something went wrong',
            responseStatus: 'Warning',
            type: ErrorVariants.WARNING,
          })
        );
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
