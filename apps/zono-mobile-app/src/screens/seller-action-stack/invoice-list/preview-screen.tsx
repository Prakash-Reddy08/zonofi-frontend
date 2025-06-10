import React, { FC, useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import {
  ACTUAL_WIDTH,
  GradientButton,
  InvoiceInfoCard,
  Strings,
  TopHeader,
  ZONOAPPROUTES,
  colors,
  globalStyles,
  Text,
  useSendAction,
  ScreenWrapper,
} from '@zonofi/zono-app';
import {
  ErrorVariants,
  Invoice,
  TrackEventType,
  dispatch,
  getAllSelectedItems,
  getLoaderState,
  showToast,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { Divider } from 'react-native-paper';
import { isEmpty } from 'lodash';
import { SellerActionStackNavProps } from '@zonofi/zono-app';
import { MessageType, isIos } from '@zonofi/common';

export const PreviewScreen: FC<SellerActionStackNavProps<'PreviewScreen'>> = ({
  navigation,
  route,
}) => {
  const { data, channel } = route.params;
  const { channelName, isLockedCustomer } = channel || {};
  const [selectedItems, setSelectedItems] = useState<Invoice[]>(data || []);
  const loader = useAppSelector(getLoaderState);
  const allSelectedItems = useAppSelector(getAllSelectedItems);

  const transformInvoiceData = (items: Invoice[]) =>
    items.map(
      ({ id, docNumber, dueDate, invoiceAmount, docs, invoiceDate }) => ({
        id,
        docNumber,
        dueDate,
        invoiceAmount,
        docs,
        invoiceDate,
      })
    );

  const messageData = transformInvoiceData(selectedItems);

  const { handleSentPress } = useSendAction({
    allSelectedItems,
    navigation,
    successScreen: ZONOAPPROUTES.CONVERSATION_SCREEN,
    trackeventType: TrackEventType.SEND_INVOICES,
    messageType: MessageType.INVOICE_LIST,
    messageData: messageData,
  });

  useEffect(() => {
    setSelectedItems(data);
  }, [data]);

  const handleRemove = (item: Invoice) => {
    setSelectedItems((prevItems) =>
      prevItems.filter((itemData) => itemData.id !== item.id)
    );
  };

  const showLockedCustomerMsg = () => {
    dispatch(
      showToast({
        canDisplay: true,
        message: `${channelName ?? 'customer'} is Locked`,
        responseStatus: 'Warning',
        type: ErrorVariants.WARNING,
      })
    );
  };

  const formatSubHeaderText = (channelName: string) => {
    return `${Strings.SEND_INVOICE} / ${Strings.THREADS} / ${channelName}`;
  };

  const formatCountText = (count: number) => {
    return `${count} ${count > 1 ? Strings.INVOICES : Strings.INVOICE} ${
      Strings.SELECTED
    }`;
  };

  const renderItem = ({ item }: { item: Invoice }) => (
    <View style={[globalStyles.mB12]}>
      <InvoiceInfoCard
        item={item}
        screen="preview"
        needDelete={true}
        onDeletePress={handleRemove}
        onDeleteLoading={false}
      />
    </View>
  );

  return (
    <ScreenWrapper
      containerStyle={[
        globalStyles.mB12,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={Strings.PREVIEW}
        onGoBack={navigation.canGoBack() && navigation.goBack}
        subHeaderText={formatSubHeaderText(channelName || '')}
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
            globalStyles.pH12,
            { color: colors['lightTheme'].black },
          ]}
        >
          {formatCountText(selectedItems.length)}
        </Text>
      </View>

      <View style={[globalStyles.flex1, globalStyles.pH12]}>
        <FlatList
          data={selectedItems}
          showsVerticalScrollIndicator={false}
          renderItem={renderItem}
          contentContainerStyle={globalStyles.pB80}
          keyExtractor={(item) => item.id.toString()}
        />
      </View>

      <View
        style={[
          globalStyles.posAbsolute,
          isIos() ? globalStyles.posBottom0 : globalStyles.posBottom12,
          globalStyles.posLeft10,
          globalStyles.posRight10,
        ]}
      >
        <GradientButton
          onPress={isLockedCustomer ? showLockedCustomerMsg : handleSentPress}
          text={`${Strings.SEND} ${selectedItems.length} ${
            selectedItems.length > 1 ? Strings.INVOICES : Strings.INVOICE
          }`}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={isEmpty(selectedItems)}
          isLoading={loader}
        />
      </View>
    </ScreenWrapper>
  );
};
