import { SVGS } from '@zonofi/commerce-design-system';
import { CustomSvg, ThemeContext, CustomPopUp } from '@zonofi/shared';
import React, { useContext, useState, useRef } from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface DownloadButtonProps {
  id: number;
  fromTable?: boolean;
  onSubmit?: () => void;
}

export const DownloadButton: React.FC<DownloadButtonProps> = ({
  id,
  fromTable = false,
  onSubmit,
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
          <CustomSvg
            svg={SVGS.Download}
            colors={{
              fill: fromTable
                ? highlight
                  ? theme.filter.highlight
                  : theme.filter.highlight
                : highlight
                ? theme.filter.highlight
                : theme.filter.text,
            }}
          />
        </View>
      }
      event={'click'}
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
          <TouchableOpacity
            onPress={() => {
              onSubmit && onSubmit();
              popupRef?.current?.close();
            }}
            style={{ flexDirection: 'row' }}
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
              Order Summary
            </Text>
          </TouchableOpacity>
        </View>
      }
    />
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 9,
    borderRadius: 6,
    marginVertical: 10,
    paddingHorizontal: 15,
    marginHorizontal: 7,
    borderWidth: 1,
  },
});
export default DownloadButton;
