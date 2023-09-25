import { SVGS } from '@zonofi/commerce-design-system';
import { CustomSvg, ThemeContext, CustomPopUp, colors } from '@zonofi/shared';
import React, { useContext, useState, useRef } from 'react';
import { FlatList } from 'react-native';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import { InVoiceItem } from './invoiceItem';
import { isEmpty } from 'lodash';

/* eslint-disable-next-line */
export interface DownloadButtonProps {
  id: number;
  fromTable?: boolean;
  onSubmit?: () => void;
  invoices?: { id: string; invoiceNumber: string }[];
  summaryText?: string;
}

export const DownloadButton: React.FC<DownloadButtonProps> = ({
  id,
  fromTable = false,
  onSubmit,
  invoices,
  summaryText = 'Invoice Summary',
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
            <Icon
              type={'antdesign'}
              name={'download'}
              color={'#4481B4'}
              size={16}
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
        <View style={styles.containtContainer}>
          <Text
            style={{
              color: '#808285',
              height: 16,
              letterSpacing: 2,
              fontSize: 16,
            }}
          >
            Download
          </Text>
          <TouchableOpacity
            onPress={() => {
              onSubmit && onSubmit();
              // popupRef?.current?.close();
            }}
            style={{
              flexDirection: 'row',
              marginVertical: 20,
              alignItems: 'center',
            }}
          >
            <Icon
              type={'antdesign'}
              name={'download'}
              color={theme.text.primary}
              size={16}
              style={{ marginRight: 5 }}
            />
            <Text
              style={{
                color: theme.text.primary,
                fontSize: 16,
                fontFamily: theme.fontConfig.semiBold.fontFamily,
              }}
            >
              {summaryText}
            </Text>
          </TouchableOpacity>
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

const styles = StyleSheet.create({
  containtContainer: {
    paddingLeft: 10,
  },
  button: {
    paddingVertical: 4,
    borderRadius: 6,
    paddingHorizontal: 15,
    marginHorizontal: 7,
    borderWidth: 1,
  },
});
export default DownloadButton;
