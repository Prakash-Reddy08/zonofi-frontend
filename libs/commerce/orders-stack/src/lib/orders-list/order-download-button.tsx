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
  const [isHovered, setIsHovered] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const onclick = (id: number) => {
    setHighlight(true);
  };

  const popupRef = useRef<any>();
  const iconColor = highlight || isHovered ? '#2C9AD9' : '#000000';

  return (
    <CustomPopUp
      popupRef={popupRef}
      icon={
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 4,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            background: highlight
              ? theme.filterButton.selected.backgroundColor
              : theme.filterButton.unselected.backgroundColor,
            cursor: 'pointer',
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={() => setHighlight(true)}
        >
          {fromTable ? (
            <img
              src={SVGS.DownloadPath}
              alt="Download"
              width={18}
              height={18}
              style={{
                filter:
                  iconColor === '#000000'
                    ? 'none'
                    : 'invert(43%) sepia(98%) saturate(2943%) hue-rotate(189deg) brightness(95%) contrast(88%)',
              }}
            />
          ) : (
            <CustomSvg
              svg={SVGS.Download}
              colors={{ fill: iconColor }}
              // colors={{
              //   fill: fromTable
              //     ? highlight
              //       ? theme.filter.highlight
              //       : theme.filter.highlight
              //     : highlight
              //       ? theme.filter.highlight
              //       : theme.filter.highlight,
              // }}
            />
          )}
        </div>
      }
      event={fromTable ? 'click' : 'hover'}
      arrow={false}
      color={theme.tag}
      onOpen={() => onclick(id)}
      onClose={() => setHighlight(false)}
      border={{
        borderRadius: 4,
      }}
      padding={'0px'}
      content={
        <div
          style={{
            padding: '8px 0',
            boxShadow: 'rgba(0, 0, 0, 0.29) 0px 4px 12px',
            borderRadius: '4px',
            border: '1px solid #d9d9d9',
          }}
        >
          <Text
            style={{
              color: '#808285',
              letterSpacing: 0.5,
              paddingHorizontal: 16,
              fontSize: 12,
              ...theme.fontConfig.regular,
            }}
          >
            Download
          </Text>
          <div
            onMouseEnter={() => setHoveredItem('receipt')}
            onMouseLeave={() => setHoveredItem(null)}
            // onPress={() => {
            //   onSubmit && onSubmit('bill', 'PDF');
            //   // popupRef?.current?.close();
            // }}
            onClick={() => onSubmit && onSubmit('bill', 'PDF')}
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '8px 16px',
              borderRadius: 4,
              cursor: 'pointer',
              backgroundColor:
                hoveredItem === 'receipt' ? '#EBF6FD' : 'transparent',
              transition: 'background-color 0.2s ease',
            }}
          >
            <img
              src={SVGS.DownloadPath}
              style={{
                width: 16,
                height: 16,
                marginRight: 12,
              }}
            />
            <Text
              style={{
                color: theme.text.primary,
                fontSize: 16,
                ...theme.fontConfig.regular,
              }}
            >
              Order Receipt
            </Text>
          </div>
          <div
            onMouseEnter={() => setHoveredItem('receiptDetails')}
            onMouseLeave={() => setHoveredItem(null)}
            // onPress={() => {
            //   onSubmit && onSubmit('receipt', 'PDF');
            //   // popupRef?.current?.close();
            // }}
            onClick={() => onSubmit && onSubmit('receipt', 'PDF')}
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '8px 16px',
              borderRadius: 4,
              cursor: 'pointer',
              backgroundColor:
                hoveredItem === 'receiptDetails' ? '#EBF6FD' : 'transparent',
              transition: 'background-color 0.2s ease',
            }}
          >
            <img
              src={SVGS.DownloadPath}
              style={{
                width: 16,
                height: 16,
                marginRight: 12,
              }}
            />
            <Text
              style={{
                color: theme.text.primary,
                fontSize: 16,
                ...theme.fontConfig.regular,
              }}
            >
              Order Details
            </Text>
          </div>
          <div
            onMouseEnter={() => setHoveredItem('bill')}
            onMouseLeave={() => setHoveredItem(null)}
            // onPress={() => {
            //   onSubmit && onSubmit('bill', 'CSV');
            //   // popupRef?.current?.close();
            // }}
            onClick={() => onSubmit && onSubmit('bill', 'CSV')}
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '8px 16px',
              borderRadius: 4,
              cursor: 'pointer',
              backgroundColor:
                hoveredItem === 'bill' ? '#EBF6FD' : 'transparent',
              transition: 'background-color 0.2s ease',
            }}
          >
            <img
              src={SVGS.DownloadPath}
              style={{
                width: 16,
                height: 16,
                marginRight: 12,
              }}
            />
            <Text
              style={{
                color: theme.text.primary,
                fontSize: 16,
                ...theme.fontConfig.regular,
              }}
            >
              Order CSV
            </Text>
          </div>
          <div
            onMouseEnter={() => setHoveredItem('sheet')}
            onMouseLeave={() => setHoveredItem(null)}
            // onPress={() => {
            //   onSubmit && onSubmit('sheet', 'XLSX');
            //   // popupRef?.current?.close();
            // }}
            onClick={() => onSubmit && onSubmit('sheet', 'XLSX')}
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '8px 16px',
              borderRadius: 4,
              cursor: 'pointer',
              backgroundColor:
                hoveredItem === 'sheet' ? '#EBF6FD' : 'transparent',
              transition: 'background-color 0.2s ease',
            }}
          >
            <img
              src={SVGS.DownloadPath}
              style={{
                width: 16,
                height: 16,
                marginRight: 12,
              }}
            />
            <Text
              style={{
                color: theme.text.primary,
                fontSize: 16,
                ...theme.fontConfig.regular,
              }}
            >
              Order XLSX
            </Text>
          </div>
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
        </div>
      }
    />
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  button: {
    paddingVertical: 0,
    borderRadius: 4,
    paddingHorizontal: 0,
    borderWidth: 0,
    width: 36,
    height: 36,
  },
});
export default OrderDownloadButton;
