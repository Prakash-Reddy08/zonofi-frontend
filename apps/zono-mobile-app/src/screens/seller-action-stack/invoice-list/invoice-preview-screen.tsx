import React, { FC, useEffect, useState } from 'react';
import { FlatList, View, Text, TouchableOpacity } from 'react-native';
import {
  ACTUAL_WIDTH,
  GradientButton,
  InvoiceInfoCard,
  ProductsInfoCard,
  Strings,
  TopHeader,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import {
  MessageType,
  TrackEventType,
  getAllSelectedItems,
  getLoaderState,
  useAppSelector,
  useSendAction,
} from '@zonofi/seller-rtk-store';
import { Divider } from 'react-native-paper';
import { isEmpty } from 'lodash';
import { SellerActionStackNavProps } from 'apps/zono-mobile-app/src/navigation';

interface ThirdSectionProps {
  onRemovePress: (item: any) => void;
  item: any;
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
  const { data, channel, type, isHideAddToCartOrOrder } = route.params;
  const [selectedData, setSelectedData] = useState<any[]>(data || []);
  const loader = useAppSelector(getLoaderState);
  const allSelectedItems = useAppSelector(getAllSelectedItems);

  const messageData =
    type === Strings.INVOICE
      ? allSelectedItems.map((invoice) => {
          const { id, docNumber, dueDate, invoiceAmount, docs } = invoice;
          return {
            id,
            docNumber,
            dueDate,
            invoiceAmount,
            docs,
          };
        })
      : allSelectedItems.map((product) => {
          const {
            id,
            isActive,
            minOrderQty,
            name,
            price,
            promotion,
            sku,
            taxCategory,
          } = product;
          return {
            id,
            isActive,
            minOrderQty,
            name,
            price,
            promotion,
            sku,
            taxCategory,
          };
        });

  const { handleSentPress } = useSendAction({
    allSelectedItems,
    navigation,
    successScreen: ZONOAPPROUTES.CONVERSATION_SCREEN,
    trackeventType:
      type === Strings.INVOICE
        ? TrackEventType.SEND_INVOICES
        : TrackEventType.SEND_PRICE_ENQUIRY,
    messageType:
      type === Strings.INVOICE
        ? MessageType.INVOICE_LIST
        : MessageType.PRICE_LIST,
    messageData: messageData,
  });

  useEffect(() => {
    setSelectedData(data);
  }, [data]);

  const handleRemovePress = (item: any) => {
    setSelectedData((prevData) =>
      prevData.filter((itemData) => itemData.id !== item.id)
    );
  };

  const renderSelectedItem = ({ item }: { item: any }) => {
    if (type === Strings.INVOICE) {
      return (
        <InvoiceInfoCard
          key={item.id}
          item={item}
          screen="preview"
          requiredThirdSection={
            <ThirdSection onRemovePress={handleRemovePress} item={item} />
          }
        />
      );
    } else {
      return (
        <ProductsInfoCard
          isHideAddToCartOrOrder={isHideAddToCartOrOrder}
          item={item}
          screen="preview"
          requiredThirdSection={
            <ThirdSection onRemovePress={handleRemovePress} item={item} />
          }
        />
      );
    }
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
        onGoBack={navigation.canGoBack && navigation.goBack}
        subHeaderText={`${
          type === Strings.INVOICE ? Strings.SEND_INVOICE : Strings.SEND_PRICE
        } / ${Strings.THREADS} / ${channel?.channelName}`}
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
          {`${selectedData.length} ${
            type === Strings.INVOICE ? Strings.INVOICE : Strings.PRICE
          }${selectedData.length > 1 ? 's' : ''} ${Strings.SELELCTED}`}
        </Text>
      </View>

      <View style={[globalStyles.flex1, globalStyles.pH16]}>
        <FlatList
          data={selectedData}
          showsVerticalScrollIndicator={false}
          renderItem={renderSelectedItem}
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
          text={`${Strings.SEND} ${selectedData.length} ${
            type === Strings.INVOICE ? Strings.INVOICE : Strings.PRICE
          }${selectedData.length > 1 ? 's' : ''}`}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={isEmpty(selectedData)}
          isLoading={loader}
        />
      </View>
    </View>
  );
};
