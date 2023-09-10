import React, { useContext } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { SVGS } from '@zonofi/seller-components';
import { useGetConnectedPOD } from '@zonofi/seller-utilities';
import { ThemeContext, colors } from '@zonofi/shared';
import { Text } from 'react-native';

export const TopHeader = () => {
  const { theme } = useContext(ThemeContext);
  const connectedPOD = useGetConnectedPOD();
  return (
    <View
      style={[
        styles.flexRow,
        styles.justifyBetween,
        styles.height75,
        styles.width100Percent,
      ]}
    >
      <View style={[{ height: 40 }]}>
        <Text style={{ ...theme.fontConfig.semiBold, fontSize: 24 }}>
          Hello Sridhar Enterprises
        </Text>
        <Text
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: 16,
            color: '#808285',
          }}
        >
          Welcome to PharmaConnect 2.0
        </Text>
      </View>
      <View style={[styles.flexRow, styles.gap10]}>
        <View style={styles.bellIcon}>
          <Icon
            type={'material-community'}
            name={'bell-outline'}
            size={32}
            color={colors.chineseWhite.color}
          />
        </View>
        <Image
          source={{
            uri:
              connectedPOD.pod === 'pharmConnect' ? SVGS.PharmConnectIcon : '',
          }}
          style={{
            height: 40,
            width: 80,
          }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  flexRow: {
    flexDirection: 'row',
  },
  marginTop30: {
    marginTop: 30,
  },
  justifyBetween: {
    justifyContent: 'space-between',
  },
  gap10: {
    // @ts-ignore
    gap: 10,
  },
  height75: {
    height: 75,
  },
  width100Percent: {
    width: '100%',
  },
  bellIcon: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.zonoWhite.color,
    borderColor: colors.lightGrey.secondColor,
    borderWidth: 1,
    borderRadius: 8,
  },
});

/*
width: 40px;
height: 40px;

UI Properties 
background: var(--white) 0% 0% no-repeat padding-box;
background: #FFFFFF 0% 0% no-repeat padding-box;
box-shadow: 0px 0px 20px #0000000A;
border: 1px solid #C9CCD680;
border-radius: 8px;
opacity: 1;
*/
