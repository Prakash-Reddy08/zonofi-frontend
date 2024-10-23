import React, { PropsWithChildren } from 'react';
import { View, StyleSheet } from 'react-native';
import { AppearAnimatedComponent } from '../appear-animated-component/appear-animated-component';
import LinearGradient from 'react-native-linear-gradient';
import { isWeb } from '@zonofi/common';

type SnackbarProps = PropsWithChildren<{
  borderRadius: number;
  colors: string[];
  delay: number;
  trigger: boolean;
  dismiss: () => void;
  position: 'left' | 'right';
}>;

export const Snackbar: React.FC<SnackbarProps> = ({
  borderRadius,
  children,
  colors,
  delay,
  trigger,
  dismiss,
  position = 'right',
}) => {
  setTimeout(() => {
    dismiss();
  }, delay + 2000);

  return (
    <View
      style={[
        position === 'right'
          ? styles.toastPostionContainer
          : styles.toastPostionLeftContainer,
        { marginHorizontal: 20 },
      ]}
    >
      <AppearAnimatedComponent delay={delay} trigger={trigger}>
        <LinearGradient
          style={[
            {
              ...styles.toastContainer,
              borderRadius: borderRadius,
            },
            isWeb() && {
              width: 500,
              right: 0,
            },
          ]}
          colors={colors}
        >
          {children}
        </LinearGradient>
      </AppearAnimatedComponent>
    </View>
  );
};

const styles = StyleSheet.create({
  toastContainer: {
    padding: 10,
    shadowColor: 'black',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 6,
  },
  toastPostionContainer: {
    position: 'absolute',
    bottom: 20,
    right: 0,
  },
  toastPostionLeftContainer: {
    position: 'absolute',
    bottom: 20,
    left: 0,
  },
});
