import { FC, useEffect, useState } from 'react';
import { FlatList, View, Text } from 'react-native';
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

export const InvoicePreviewScreen: FC<
  SellerActionStackNavProps<'InvoicePreviewScreen'>
> = ({ navigation, route }) => {
  const { data, channelName } = route?.params;
  const [invoiceData, setInvoiceData] = useState<Invoice[]>([]);

  useEffect(() => {
    setInvoiceData(data);
  }, [data]);

  const renderItem = ({ item }) => {
    return (
      <InvoiceInfoCard
        key={item.id}
        item={item}
        screen={'preview'}
        requiredThirdSection={false}
      />
    );
  };

  const handleContinuePress = () => {};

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
        subHeaderText={`${Strings.THREADS} / ${channelName}`}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.7}
        truncateText={false}
      />
      <Divider style={[globalStyles.divider]} />
      <View
        style={[
          globalStyles.pV13,
          globalStyles.mB10,
          {
            backgroundColor: colors['lightTheme'].white,
          },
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
          {`${invoiceData.length} Invoice selected`}
        </Text>
      </View>

      <View style={[globalStyles.flex1, globalStyles.pH16]}>
        <FlatList
          data={invoiceData}
          showsVerticalScrollIndicator={false}
          renderItem={renderItem}
          contentContainerStyle={[globalStyles.pB80]}
          keyExtractor={(item: Invoice) => item.id.toString()}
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
          text={`Send ${invoiceData.length} Invoice`}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
        />
      </View>
    </View>
  );
};
