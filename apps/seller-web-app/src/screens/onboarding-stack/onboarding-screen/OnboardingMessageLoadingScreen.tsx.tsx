import { LoadingSpinner, colors } from '@zonofi/shared';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export const OnboardingMessageLoadingScreen: React.FC<{
  loadingMessage: string;
}> = ({ loadingMessage }) => {
  return (
    <View style={styles.root}>
      <Text>
        <LoadingSpinner size={'small'} />
        {loadingMessage}
      </Text>
    </View>
  );
};
const styles = StyleSheet.create({
  root: {
    backgroundColor: colors.white.color,
    // @ts-ignore
    paddingHorizontal: '6rem',
    paddingVertical: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 500,
    minWidth: 500,
    boxShadow: 'rgba(0, 0, 0, 0.05) 0px 0px 20px 20px',
  },
});
