import React, { FC, useEffect, useState } from 'react';
import { FlatList, View, TouchableOpacity } from 'react-native';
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
  Text,
  useSendAction,
  ScreenWrapper,
} from '@zonofi/zono-app';
import {
  ErrorVariants,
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

interface RemoveButtonProps {
  onRemove: (item: any) => void;
  item: any;
}

const RemoveButton: FC<RemoveButtonProps> = ({ onRemove, item }) => (
  <View style={[globalStyles.alignSelfFlexEnd, globalStyles.pT16]}>
    <TouchableOpacity
      activeOpacity={0.7}
      hitSlop={{ top: 10, right: 10, left: 10, bottom: 10 }}
      onPress={() => onRemove(item)}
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

interface ItemTypeConfig {
  component: FC<any>;
  messageType: MessageType;
  trackEventType: TrackEventType;
  transformData: (items: any[]) => any[];
  singularLabel: string;
  pluralLabel: string;
  headerLabel: string;
}

const itemTypeConfigs: Record<string, ItemTypeConfig> = {
  [Strings.INVOICE]: {
    component: InvoiceInfoCard,
    messageType: MessageType.INVOICE_LIST,
    trackEventType: TrackEventType.SEND_INVOICES,
    transformData: (items) =>
      items.map(
        ({ id, docNumber, dueDate, invoiceAmount, docs, invoiceDate }) => ({
          id,
          docNumber,
          dueDate,
          invoiceAmount,
          docs,
          invoiceDate,
        })
      ),
    singularLabel: Strings.INVOICE,
    pluralLabel: Strings.INVOICES,
    headerLabel: Strings.SEND_INVOICE,
  },
  [Strings.PRICE]: {
    component: ProductsInfoCard,
    messageType: MessageType.PRICE_LIST,
    trackEventType: TrackEventType.SEND_PRICE_ENQUIRY,
    transformData: (items) =>
      items.map(
        ({
          id,
          isActive,
          minOrderQty,
          name,
          PTR,
          promotions,
          sku,
          taxCategory,
        }) => ({
          id,
          isActive,
          minOrderQty,
          name,
          price: PTR / 100,
          promotions,
          sku,
          taxCategory: taxCategory['name'],
        })
      ),
    singularLabel: Strings.PRODUCT,
    pluralLabel: Strings.PRODUCTS,
    headerLabel: Strings.SEND_PRICE,
  },
};

const formatSubHeaderText = (type: string, channelName: string) => {
  const { headerLabel } = itemTypeConfigs[type];
  return `${headerLabel} / ${Strings.THREADS} / ${channelName}`;
};

const formatCountText = (type: string, count: number) => {
  const { singularLabel, pluralLabel } = itemTypeConfigs[type];
  return `${count} ${count > 1 ? pluralLabel : singularLabel} ${
    Strings.SELELCTED
  }`;
};

export const PreviewScreen: FC<SellerActionStackNavProps<'PreviewScreen'>> = ({
  navigation,
  route,
}) => {
  const { data, channel, type, isHideAddToCartOrOrder } = route.params;
  const { channelName, isLockedCustomer } = channel || {};
  const [selectedItems, setSelectedItems] = useState<any[]>(data || []);
  const loader = useAppSelector(getLoaderState);
  const allSelectedItems = useAppSelector(getAllSelectedItems);

  const {
    component: ItemComponent,
    messageType,
    trackEventType,
    transformData,
  } = itemTypeConfigs[type as string];

  const messageData = transformData(selectedItems);

  const { handleSentPress } = useSendAction({
    allSelectedItems,
    navigation,
    successScreen: ZONOAPPROUTES.CONVERSATION_SCREEN,
    trackeventType: trackEventType,
    messageType: messageType,
    messageData: messageData,
  });

  useEffect(() => {
    setSelectedItems(data);
  }, [data]);

  const handleRemove = (item: any) => {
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

  const renderItem = ({ item }: { item: any }) => (
    <ItemComponent
      key={item.id}
      item={item}
      screen="preview"
      requiredSecondSection={
        <RemoveButton onRemove={handleRemove} item={item} />
      }
      isHideAddToCartOrOrder={isHideAddToCartOrOrder}
    />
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
        subHeaderText={formatSubHeaderText(type as string, channelName || '')}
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
          {formatCountText(type as string, selectedItems.length)}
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
            itemTypeConfigs[type as string]?.singularLabel
          }${selectedItems.length > 1 ? 's' : ''}`}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={isEmpty(selectedItems)}
          isLoading={loader}
        />
      </View>
    </ScreenWrapper>
  );
};
