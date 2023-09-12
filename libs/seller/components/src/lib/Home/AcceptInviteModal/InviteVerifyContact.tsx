import React, { useContext, useState } from 'react';
import { useGetConnectedPOD } from '@zonofi/seller-utilities';
import { Button, Strings, ThemeContext, colors } from '@zonofi/shared';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SVGS } from '../../Assets';

export interface InviteVerifyContactProps {
  setConnected: (value: boolean) => void;
}

export const InviteVerifyContact: React.FC<InviteVerifyContactProps> = ({
  setConnected,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [heading, setHeading] = useState('Verify your Mobile & Email Id');
  const [info, setInfo] = useState('We sent you a code on +91 99999 99932');
  return (
    <View style={styles.root}>
      <Image
        source={{
          uri: SVGS.SuccessTick,
        }}
        style={[
          {
            height: 100,
            width: 100,
          },
        ]}
      />
      <View style={styles.message}>
        <Text
          style={[
            styles.heading,
            { ...theme.fontConfig.bold, color: colors.eerieBlack.teritiary },
          ]}
        >
          {heading}
        </Text>
        <Text
          style={[
            styles.info,
            { ...theme.fontConfig.regular, color: colors.eerieBlack.teritiary },
          ]}
        >
          {info}
        </Text>
      </View>
      <View></View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  message: {
    marginBottom: '5rem',
    width: '90%',
  },
  heading: {
    fontSize: 23,
    marginVertical: '2rem',
  },
  info: {
    fontSize: 16,
  },
  storeButton: {
    width: '48%',
  },
  storeButtonText: {
    fontSize: 15,
  },
});
