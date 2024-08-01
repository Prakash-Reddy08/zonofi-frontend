import React, { FC, useEffect, useState } from 'react';
import { FlatList, View, Text, TouchableOpacity } from 'react-native';
import {
  ACTUAL_WIDTH,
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
  const loader = useAppSelector(getLoaderState);
  const allSelectedItems = useAppSelector(getAllSelectedItems);

  const { handleSentPress } = useSendAction({
    allSelectedItems,
    navigation,
    successScreen: ZONOAPPROUTES.CONVERSATION_SCREEN,
    trackeventType: TrackEventType.SEND_INVOICES,
  });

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
