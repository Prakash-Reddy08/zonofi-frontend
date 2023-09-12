import React, { useContext, useState } from 'react';
import { Button, Strings, ThemeContext, colors } from '@zonofi/shared';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SVGS } from '../../Assets';

export interface InviteSuccessProps {}

export const InviteSuccess: React.FC<InviteSuccessProps> = ({}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View style={[styles.root]}>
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
          {Strings.YOU_ARE_NOW_CONNECTED}
        </Text>
        <Text
          style={[
            styles.info,
            { ...theme.fontConfig.regular, color: colors.eerieBlack.teritiary },
          ]}
        >
          {Strings.CONNECTED_SUCCESSFULLY.replace('X', 'Abbott')}
        </Text>
      </View>
      <View style={[styles.buttons]}>
        <TouchableOpacity style={[styles.homeButton]} onPress={() => {}}>
          <Text
            style={[
              styles.homeButtonText,
              {
                ...theme.fontConfig.medium,
              },
            ]}
          >
            Go Home
          </Text>
        </TouchableOpacity>
        <Button
          variant={'gradient'}
          text={'Visit Store'}
          onPress={() => {}}
          gradientColors={Object.values(theme.gradientButton)}
          textStyle={[
            {
              ...theme.fontConfig.medium,
              color: colors.white.color,
            },
            styles.storeButtonText,
          ]}
          outerStyle={styles.storeButton}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    alignItems: 'center',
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
  buttons: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  homeButton: {
    width: '48%',
    paddingVertical: 16,
    border: '1px solid #5281B0',
    borderRadius: 10,
    justifyContent: 'space-between',
  },
  homeButtonText: {
    color: '#5281B0',
    fontSize: 15,
  },
  storeButton: {
    width: '48%',
  },
  storeButtonText: {
    fontSize: 15,
  },
});
