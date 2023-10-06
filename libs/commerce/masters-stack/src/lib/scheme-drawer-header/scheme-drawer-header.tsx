import { colors, ThemeContext, Tooltip } from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { getToolTipMap } from '../scheme-list/scheme-list';
import { SVGS } from '@zonofi/commerce-design-system';
import { Scheme } from '@zonofi/seller-rtk-store';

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
        {schemeDetails && getToolTip(schemeDetails)}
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

const getToolTip = (scheme: Scheme) => {
  const value = getToolTipMap(scheme);
  return (
    <Tooltip
      title={value.title}
      bgColor={value.bgColor}
      image={value.image}
      textColor={value.color}
      text={value.text}
    />
  );
};

const styles = StyleSheet.create({
  header: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: '4%',
    width: '100%',
    paddingHorizontal: '20px',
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
