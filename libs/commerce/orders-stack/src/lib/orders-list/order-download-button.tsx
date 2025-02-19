import { SVGS } from '@zonofi/commerce-design-system';
import { CustomSvg, ThemeContext, CustomPopUp, colors } from '@zonofi/shared';
import React, { useContext, useState, useRef } from 'react';
import { FlatList } from 'react-native';
import { View, StyleSheet, Text, TouchableOpacity, Image } from 'react-native';
import { Divider } from 'react-native-paper';

import { InVoiceItem } from 'libs/commerce/common/src/lib/download-button/invoice-item';

import { isEmpty } from 'lodash';

/* eslint-disable-next-line */
export interface orderDownloadButton {
  id: number;
  fromTable?: boolean;
  onSubmit?: (type: string, downloadtype: string) => void;
  invoices?: { id: string; invoiceNumber: string }[];
  summaryText?: string;
}

export const OrderDownloadButton: React.FC<orderDownloadButton> = ({
  id,
  fromTable = false,
  onSubmit,
  invoices,
  summaryText = 'Order Summary',
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [highlight, setHighlight] = useState(false);

  const onclick = (id: number) => {
    setHighlight(true);
  };

  const popupRef = useRef<any>();

  return (
    <CustomPopUp
      popupRef={popupRef}
      icon={
        <View
          style={[
            styles.button,
            fromTable
              ? highlight
                ? theme.filterButton.selected
                : theme.filterButton.unselected
              : highlight
              ? theme.filterButton.selected
              : theme.filterButton.unselected,
          ]}
        >
          {fromTable ? (
            <Image
              source={{ uri: SVGS.DownloadPath }}
              style={{
                width: 18,
                height: 18,
                marginRight: 4,
              }}
            />
          ) : (
            <CustomSvg
              svg={SVGS.Download}
              colors={{
                fill: fromTable
                  ? highlight
                    ? theme.filter.highlight
                    : theme.filter.highlight
                  : highlight
                  ? theme.filter.highlight
                  : theme.filter.highlight,
              }}
            />
          )}
        </View>
      }
      event={fromTable ? 'click' : 'hover'}
      arrow={false}
      color={theme.tag}
      onOpen={() => onclick(id)}
      onClose={() => setHighlight(false)}
      border={{
        borderRadius: 4,
      }}
      padding={'15px'}
      content={
        <View>
          <Text
            style={{
              color: '#808285',
              height: 16,
              letterSpacing: 2,
              fontSize: 16,
              ...theme.fontConfig.regular,
            }}
          >
            Download
          </Text>
          <TouchableOpacity
            onPress={() => {
              onSubmit && onSubmit('bill', 'PDF');
              // popupRef?.current?.close();
            }}
            style={{
              flexDirection: 'row',
              marginVertical: 10,
              marginTop: 13,
              alignItems: 'center',
            }}
          >
            <Image
              source={{ uri: SVGS.DownloadBlue }}
              style={{
                width: 16,
                height: 16,
                marginRight: 6,
              }}
            />
            <Text
              style={{
                color: theme.text.primary,
                fontSize: 16,
                fontFamily: theme.fontConfig.semiBold.fontFamily,
              }}
            >
              Order Receipt
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              onSubmit && onSubmit('receipt', 'PDF');
              // popupRef?.current?.close();
            }}
            style={{
              flexDirection: 'row',
              marginVertical: 10,
              alignItems: 'center',
            }}
          >
            <Image
              source={{ uri: SVGS.DownloadBlue }}
              style={{
                width: 16,
                height: 16,
                marginRight: 6,
              }}
            />
            <Text
              style={{
                color: theme.text.primary,
                fontSize: 16,
                fontFamily: theme.fontConfig.semiBold.fontFamily,
              }}
            >
              Order Details
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              onSubmit && onSubmit('bill', 'CSV');
              // popupRef?.current?.close();
            }}
            style={{
              flexDirection: 'row',
              marginVertical: 10,
              marginTop: 13,
              alignItems: 'center',
            }}
          >
            <Image
              source={{ uri: SVGS.DownloadBlue }}
              style={{
                width: 16,
                height: 16,
                marginRight: 6,
              }}
            />
            <Text
              style={{
                color: theme.text.primary,
                fontSize: 16,
                fontFamily: theme.fontConfig.semiBold.fontFamily,
              }}
            >
              Order CSV
            </Text>
          </TouchableOpacity>
          {/* <TouchableOpacity
            onPress={() => {
              onSubmit && onSubmit('sheet', 'XLSX');
              // popupRef?.current?.close();
            }}
            style={{
              flexDirection: 'row',
              marginVertical: 10,
              marginTop: 13,
              alignItems: 'center',
            }}
          >
            <Image
              source={{ uri: SVGS.DownloadBlue }}
              style={{
                width: 16,
                height: 16,
                marginRight: 6,
              }}
            />
            <Text
              style={{
                color: theme.text.primary,
                fontSize: 16,
                fontFamily: theme.fontConfig.semiBold.fontFamily,
              }}
            >
              Order XLSX
            </Text>
          </TouchableOpacity> */}
          {!isEmpty(invoices) && (
            <>
              <Divider
                style={{
                  backgroundColor: colors.chineseWhite.color,
                  height: 1,
                }}
              />

              <FlatList
                showsVerticalScrollIndicator={false}
                data={invoices}
                renderItem={({ item }) => {
                  return <InVoiceItem invoice={item} />;
                }}
              />
            </>
          )}
        </View>
      }
    />
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  button: {
    paddingVertical: 4,
    borderRadius: 6,
    paddingHorizontal: 10,
    borderWidth: 1,
  },
});
export default OrderDownloadButton;
