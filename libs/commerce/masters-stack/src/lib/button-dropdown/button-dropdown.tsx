/* eslint-disable-next-line */

import { SVGS } from '@zonofi/commerce-design-system';
import { dispatch, updateHeaderVisible } from '@zonofi/seller-rtk-store';
import {
  CustomPopUp,
  CustomSvg,
  Environment,
  ThemeContext,
  colors,
  getConfigValue,
} from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useLocation, useNavigate } from 'react-router-dom';

export interface Buttons {
  buttonName: string;
  filePath: string;
  svg: string;
}

export interface CommonHeaderButtonDropdown {
  isCfa?: boolean;
  data?: Buttons[];
  title: string;
  navigatePage: (item: any) => void;
}

export const CommonHeaderButtonDropdown: React.FC<
  CommonHeaderButtonDropdown
> = ({ data, title, isCfa = false, navigatePage }) => {
  const themeContext = useContext(ThemeContext);
  const { theme } = themeContext;

  const [headerOpened, setHeaderOpened] = useState(false);

  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;

  const onSelectItem = (item: Buttons) => {
    setHeaderOpened(false);
    navigatePage(item);
  };

  return (
    <CustomPopUp
      icon={
        <>
          {isPharmConnect ? (
            <>
              {title}&nbsp;&nbsp;
              <CustomSvg
                svg={SVGS.DropDown}
                colors={{
                  fill: isCfa ? colors.white.color : colors.steelBlue.color,
                }}
              />
            </>
          ) : (
            <View
              style={{
                backgroundColor: '#E8F4FA',
                borderWidth: 2,
                borderColor: '#2C9AD9',
                borderRadius: 4,
                borderStyle: 'solid',
                padding: 8,
              }}
            >
              <Text
                style={{
                  color: '#2C9AD9',
                  fontSize: 15,
                  fontFamily: theme.fontConfig.bold.fontFamily,
                  fontWeight: theme.fontConfig.semiBold.fontWeight,
                }}
              >
                {title}&nbsp;&nbsp;
                <CustomSvg
                  svg={SVGS.SmallDropdown}
                  colors={{
                    fill: '#2C9AD9',
                  }}
                />
              </Text>
            </View>
          )}
        </>
      }
      iconStyles={{
        padding: 10,
        marginHorizontal: 2,
        marginVertical: 4,
        fontFamily: theme.fontConfig.bold.fontFamily,
        color: isCfa ? colors.white.color : colors.steelBlue.color,
        cursor: 'pointer',
        flexDirection: 'row',
        alignItems: 'baseline',
        justifyContent: 'space-between',
        backgroundColor: isCfa
          ? colors.steelBlue.color
          : headerOpened
          ? theme.dropDown.primary
          : 'inherit',
        borderRadius: 4,
      }}
      event="click"
      arrow={false}
      open={headerOpened}
      onOpen={() => setHeaderOpened(true)}
      onClose={() => setHeaderOpened(false)}
      position={['bottom left', 'bottom right']}
      content={
        <View
          style={{
            backgroundColor: theme.dropDown.background,
            borderWidth: 1,
            borderColor: colors.chineseWhite.primary,
            borderRadius: 6,
            borderStyle: 'solid',
          }}
        >
          {data &&
            data?.map((item) => (
              <Pressable onPress={() => onSelectItem(item)} style={[]}>
                <View style={[styles.listItem]}>
                  <CustomSvg
                    svg={item.svg}
                    colors={{ fill: theme.text.primary }}
                  />
                  <Text
                    style={[
                      styles.listText,
                      {
                        color: theme.text.primary,
                        fontFamily: theme.fontConfig.regular.fontFamily,
                      },
                    ]}
                  >
                    {item.buttonName}
                  </Text>
                </View>
              </Pressable>
            ))}
        </View>
      }
    />
  );
};

const styles = StyleSheet.create({
  listItem: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    cursor: 'pointer',
    alignItems: 'center',
    flexDirection: 'row',
  },
  listText: {
    paddingLeft: 8,
    fontSize: 16,
  },
});

export default CommonHeaderButtonDropdown;
