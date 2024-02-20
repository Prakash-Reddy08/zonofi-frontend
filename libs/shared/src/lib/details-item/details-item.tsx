import { View, Text, StyleSheet } from 'react-native';
import React, { useContext, useRef, useState } from 'react';
import _ from 'lodash';
import { Font } from '../types';
import { ThemeContext } from '../contexts/ThemeContext';
import { Divider } from 'react-native-paper';
import Popup from 'reactjs-popup';
import Icon from 'react-native-easy-icon';
import { colors } from '../colors/colors';
import { TogglePopUp } from '../toggle-pop-up/toggle-pop-up';

/* eslint-disable-next-line */
export interface DetailsItemProps {
  heading?: string;
  value?: string | number | JSX.Element;
  list?: JSX.Element;
  headingFont?: Font;
  valueFont?: Font;
  textColor?: string;
  headingFontSize?: number;
  valueFontSize?: number;
  padding?: boolean;
  headingColor?: string;
  underline?: boolean;
  horizontalLine?: boolean;
  valueTextId?: string;
  fullAmount?: string;
  marginVertical?: number;
}

export const DetailsItem: React.FC<DetailsItemProps> = ({
  heading,
  value,
  list,
  headingFont,
  valueFont,
  textColor,
  headingFontSize,
  valueFontSize,
  padding,
  headingColor,
  underline = false,
  horizontalLine = false,
  marginVertical,
  valueTextId,
  fullAmount,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const popupRef = useRef() as any;
  const [modal, setModal] = useState(false);
  return (
    <>
      <View
        style={[
          styles.container,
          {
            marginVertical: marginVertical ?? (padding ? 8 : 16),
            flex: 1,
          },
        ]}
      >
        {heading && (
          <Text
            style={[
              headingFont ?? theme.fontConfig.bold,
              {
                color: headingColor ?? theme.text.primary,
                paddingBottom: padding ? 0 : 4,
                fontSize: headingFontSize ?? 12,
              },
              _.isUndefined(headingColor) && { opacity: 0.4 },
            ]}
          >
            {heading}
          </Text>
        )}
        {!_.isNull(value) || !_.isUndefined(value) ? (
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text
              style={[
                valueFont ?? theme.fontConfig.regular,
                {
                  color: textColor ?? theme.text.primary,
                  fontSize: valueFontSize ?? 16,
                  textDecorationLine: underline ? 'underline' : 'none',
                },
              ]}
              nativeID={valueTextId}
            >
              {value}
            </Text>
            <TogglePopUp heading={heading} value={fullAmount} />
          </View>
        ) : null}
        {list && <View>{list}</View>}
      </View>
      {horizontalLine && (
        <Divider
          style={{
            backgroundColor: '#DFE0E0',
            height: 48,
            width: 1,
            marginHorizontal: 4,
            marginLeft: '34%',
          }}
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    marginHorizontal: 10,
  },
});
export default DetailsItem;
