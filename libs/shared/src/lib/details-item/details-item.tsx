import { View, Text, StyleSheet } from 'react-native';
import React, { useContext, useRef, useState } from 'react';
import _ from 'lodash';
import { Font } from '../types';
import { ThemeContext } from '../contexts/ThemeContext';
import { Divider } from 'react-native-paper';
import Popup from 'reactjs-popup';
import Icon from 'react-native-easy-icon';
import { colors } from '../colors/colors';

/* eslint-disable-next-line */
export interface DetailsItemProps {
  heading: string;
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
            marginVertical: padding ? 8 : 16,
            flex: 1,
          },
        ]}
      >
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
            {!_.isNull(fullAmount) &&
              !_.isUndefined(fullAmount) &&
              fullAmount?.length > 1 && (
                <Popup
                  ref={popupRef}
                  trigger={
                    <View style={{ marginTop: 5, marginLeft: 4 }}>
                      <Icon
                        name="info"
                        type="foundation"
                        size={16}
                        color={modal ? '#4481B4' : colors.manatee.color}
                      />
                    </View>
                  }
                  open={modal}
                  onOpen={() => setModal(true)}
                  on={['focus', 'hover']}
                  onClose={() => setModal(false)}
                  position={['bottom right', 'bottom right']}
                  contentStyle={{ zIndex: 420000 }}
                >
                  <View
                    style={{
                      backgroundColor: theme?.menu?.background,
                      borderColor: theme.enableEdit ? 'transparent' : '#DFE0E0',
                      height: 'auto',
                      width: 'auto',
                      shadowColor: '#00000029',
                      shadowOffset: {
                        width: 0,
                        height: 3,
                      },
                      flexDirection: 'column',
                      shadowOpacity: 0.6,
                      shadowRadius: 6,
                      padding: 10,
                      borderRadius: 6,
                    }}
                  >
                    <Text
                      style={[
                        {
                          fontSize: 16,
                          color: theme.text.primary,
                          fontFamily: theme.fontConfig.semiBold.fontFamily,
                        },
                      ]}
                    >
                      {heading}
                    </Text>
                    <Text
                      style={{
                        color: '#808285',
                        fontSize: 14,
                        marginTop: 3,
                        fontFamily: theme.fontConfig.regular.fontFamily,
                      }}
                    >
                      {fullAmount}
                    </Text>
                  </View>
                </Popup>
              )}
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
