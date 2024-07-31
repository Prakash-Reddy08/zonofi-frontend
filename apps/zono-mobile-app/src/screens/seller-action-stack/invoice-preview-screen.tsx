import React, { FC, useEffect, useState } from 'react';
import { FlatList, View, Text, TouchableOpacity } from 'react-native';
import {
  ACTUAL_WIDTH,
  GradientButton,
  InvoiceInfoCard,
  Strings,
  TopHeader,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { SellerActionStackNavProps } from '../../navigation';
import { Invoice } from '@zonofi/seller-rtk-store';
import { Divider } from 'react-native-paper';
import { isEmpty } from 'lodash';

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
  const { data, channelName } = route.params;
  const [invoiceData, setInvoiceData] = useState<Invoice[]>(data || []);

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

  const handleContinuePress = () => {
    // Handle the continue button press logic here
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
        subHeaderText={`${Strings.THREADS} / ${channelName}`}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.7}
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
          {`${invoiceData.length} Invoice${
            invoiceData.length > 1 ? 's' : ''
          } selected`}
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
          onPress={handleContinuePress}
          text={`Send ${invoiceData.length} Invoice${
            invoiceData.length > 1 ? 's' : ''
          }`}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={isEmpty(invoiceData)}
        />
      </View>
    </View>
  );
};
