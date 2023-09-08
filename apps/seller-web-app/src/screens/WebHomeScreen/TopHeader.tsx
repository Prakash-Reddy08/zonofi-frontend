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
        <Icon
          type={'material'}
          name={'notifications'}
          size={32}
          color={'#DFE0E0'}
        />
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
});

/*
upper text =>

top: 32px;
left: 100px;
width: 274px;
height: 32px;

UI Properties 
color: var(--black);
text-align: left;
font: normal normal 600 24px/19px Segoe UI;
letter-spacing: 0px;
color: #1D1D22;
opacity: 1;

lower text => 

top: 64px;
left: 100px;
width: 225px;
height: 21px;

UI Properties 
color: var(--grey-100-);
text-align: left;
font: normal normal 600 16px/19px Segoe UI;
letter-spacing: 0px;
color: #808285;
opacity: 1;


well icon
top: 42px;
left: 1117px;
width: 32px;
height: 32px;
 UI Properties
background: var(--grey-25-) 0% 0% no-repeat padding-box;
background: #DFE0E0 0% 0% no-repeat padding-box;
opacity: 0;
*/
