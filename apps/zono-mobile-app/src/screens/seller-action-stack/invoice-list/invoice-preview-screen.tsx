import React, { FC, useEffect, useState } from 'react';
import { FlatList, View, Text, TouchableOpacity } from 'react-native';
import {
  ACTUAL_WIDTH,
  ErrorVariants,
  GradientButton,
  InvoiceInfoCard,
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
  getUserData,
  showToast,
  useAppSelector,
  useTrackEventMutation,
} from '@zonofi/seller-rtk-store';
import { Divider } from 'react-native-paper';
import { isEmpty } from 'lodash';
import { usePublishMessage } from '@zonofi/pubnub-common';
import uuid from 'react-native-uuid';
import moment from 'moment';
import { SellerActionStackNavProps } from 'apps/zono-mobile-app/src/navigation';

interface ThirdSectionProps {
  onRemovePress: (item: Invoice) => void;
  item: Invoice;
}

const ThirdSection: FC<ThirdSectionProps> = ({ onRemovePress, item }) => (
  <View style={[globalStyles.alignSelfFlexEnd, globalStyles.pT16]}>
    <TouchableOpacity
      activeOpacity={0.7}
      hitSlop={{ top: 10, right: 10, left: 10, bottom: 10 }}
      onPress={() => onRemovePress(item)}
    >
      <Text
        style={[
          globalStyles.ttHovesMedium16,
          { color: colors['lightTheme'].red70Opacity },
        ]}
      >
        {Strings.REMOVE}
      </Text>
    </TouchableOpacity>
  </View>
);

export const InvoicePreviewScreen: FC<
  SellerActionStackNavProps<'InvoicePreviewScreen'>
> = ({ navigation, route }) => {
  const { data, channel } = route.params;
  const [invoiceData, setInvoiceData] = useState<Invoice[]>(data || []);
  const { publishMessage } = usePublishMessage();
  const userDetails = useAppSelector(getUserData);
  const [trackEventAPI] = useTrackEventMutation();

  const [loader, setloader] = useState<boolean>(false);
  useEffect(() => {
    setInvoiceData(data);
  }, [data]);

  const handleRemovePress = (item: Invoice) => {
    setInvoiceData((prevData) =>
      prevData.filter((invoice) => invoice.id !== item.id)
    );
  };

  const renderInvoiceItem = ({ item }: { item: Invoice }) => (
    <InvoiceInfoCard
      key={item.id}
      item={item}
      screen="preview"
      requiredThirdSection={
        <ThirdSection onRemovePress={handleRemovePress} item={item} />
      }
    />
  );

  const handleSentPress = async () => {
    setloader(true);
    const messageId = uuid.v4() as string;
    const messageData = invoiceData.map((invoice) => {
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
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.CONVERSATION_SCREEN);
        setloader(false);
      })
      .catch(() => {
        setloader(false);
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
        headerText={Strings.PREVIEW}
        onGoBack={navigation.canGoBack ? navigation.goBack : undefined}
        subHeaderText={`${Strings.SEND_INVOICE} / ${Strings.THREADS} / ${channel?.channelName}`}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.8}
        truncateText={false}
      />
      <Divider style={[globalStyles.divider]} />
      <View
        style={[
          globalStyles.pV13,
          globalStyles.mB10,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesMedium14,
            globalStyles.pH16,
            { color: colors['lightTheme'].black },
          ]}
        >
          {`${invoiceData.length} ${Strings.INVOICE}${
            invoiceData.length > 1 ? 's' : ''
          } ${Strings.SELELCTED}`}
        </Text>
      </View>

      <View style={[globalStyles.flex1, globalStyles.pH16]}>
        <FlatList
          data={invoiceData}
          showsVerticalScrollIndicator={false}
          renderItem={renderInvoiceItem}
          contentContainerStyle={globalStyles.pB80}
          keyExtractor={(item) => item.id.toString()}
        />
      </View>

      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posBottom10,
          globalStyles.posLeft10,
          globalStyles.posRight10,
        ]}
      >
        <GradientButton
          onPress={handleSentPress}
          text={`${Strings.SEND} ${invoiceData.length} ${Strings.INVOICE}${
            invoiceData.length > 1 ? 's' : ''
          }`}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={isEmpty(invoiceData)}
          isLoading={loader}
        />
      </View>
    </View>
  );
};
