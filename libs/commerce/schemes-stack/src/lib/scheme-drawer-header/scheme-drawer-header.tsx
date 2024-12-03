import { colors, Theme, ThemeContext, Tooltip } from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import { View, Text } from 'react-native';
import { getToolTipMap } from '../scheme-list/scheme-list';
import { SVGS } from '@zonofi/commerce-design-system';
import { Scheme } from '@zonofi/seller-rtk-store';
import EStyleSheet from 'react-native-extended-stylesheet';

export interface SchemeDrawerHeaderProps {
  closeDrawer: () => void;
  schemeName: string | number;
  startsAt: Date | string | undefined;
  endsAt: Date | string | undefined;
  schemeDetails: Scheme | undefined;
}

export const SchemeDrawerHeader: React.FC<SchemeDrawerHeaderProps> = ({
  closeDrawer,
  schemeName,
  startsAt,
  endsAt,
  schemeDetails,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [isHovered, setIsHovered] = useState(false);

  const handlePressIn = () => {
    setIsHovered(true);
  };

  const handlePressOut = () => {
    setIsHovered(false);
  };

  return (
    <View style={[styles.header, { backgroundColor: theme.drawer.header }]}>
      <View
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text
          style={[
            {
              color: theme.text.primary,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              fontSize: 20,
              marginRight: 8,
            },
          ]}
        >
          {schemeName}
        </Text>
        {schemeDetails && getToolTip(schemeDetails, theme)}
      </View>
      {isHovered ? (
        <img
          src={SVGS.HoverActive}
          onMouseLeave={handlePressOut}
          onClick={() => closeDrawer()}
          style={{ cursor: 'pointer' }}
          alt=""
        />
      ) : (
        <img
          src={SVGS.Default}
          onMouseEnter={handlePressIn}
          onClick={() => closeDrawer()}
          style={{ cursor: 'pointer' }}
          alt=""
        />
      )}
    </View>
  );
};

const getToolTip = (scheme: Scheme, theme: Theme) => {
  const value = getToolTipMap(scheme);
  return (
    <Tooltip title={value.title}>
      <div
        style={{
          backgroundColor: value.bgColor,
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 4,
          paddingRight: 3,
          paddingLeft: 3,
          paddingTop: 2,
          paddingBottom: 2,
          width: '5vw',
          gap: 2,
        }}
      >
        <img src={value.image} style={{ height: 16, width: 16 }} alt="" />
        <p
          style={{
            ...theme.fontConfig.regular,
            fontSize: 10,
            color: value.color,
            margin: 0,
            padding: 0,
          }}
        >
          {value.text}
        </p>
      </div>
    </Tooltip>
  );
};

const styles = EStyleSheet.create({
  header: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    padding: 20,
    width: '100%',
  },
  title: {
    fontSize: 22,
    marginRight: 10,
    marginTop: -4,
  },
  rightAlign: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    width: '20%',
    alignSelf: 'flex-end',
  },
  divider: {
    height: 2,
    backgroundColor: colors.manatee.opacity20,
    marginHorizontal: '3.5%',
  },
  tagContainer: {
    borderRadius: 1,
    paddingHorizontal: '3%',
    paddingVertical: '2%',
    marginLeft: '4%',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
  },
  tagText: {
    fontFamily: 'Fira Sans',
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 1.2,
  },
});

export default SchemeDrawerHeader;
