import React, { PropsWithChildren } from 'react';
import { View, StyleSheet } from 'react-native';

import { AppearAnimatedComponent } from '@zonofi/design-system';
import LinearGradient from 'react-native-linear-gradient';

type ToastComponentProps = PropsWithChildren<{
  borderRadius: number;
  colors: string[];
  delay: number;
  trigger: boolean;
}>;

export const ToastComponent: React.FC<ToastComponentProps> = ({
  borderRadius,
  children,
  colors,
  delay,
  trigger,
}) => {
  
  return (
    <View style={styles.toastPostionContainer}>
      <AppearAnimatedComponent delay={delay} trigger={trigger}>
        <LinearGradient
          style={{
            ...styles.toastContainer,
            borderRadius: borderRadius,
          }}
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
    margin: '15%',
    padding: 7,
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
    bottom: 100,
    left: 0,
    right: 0,
  },
});
