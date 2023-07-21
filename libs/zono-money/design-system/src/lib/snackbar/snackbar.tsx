import React, { PropsWithChildren } from 'react';
import { View, StyleSheet } from 'react-native';
import { AppearAnimatedComponent } from '../appear-animated-component/appear-animated-component';
import LinearGradient from 'react-native-linear-gradient';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { isWeb } from '@zonofi/zono-money-helpers';

type SnackbarProps = PropsWithChildren<{
  borderRadius: number;
  colors: string[];
  delay: number;
  trigger: boolean;
  dismiss: () => void;
}>;

export const Snackbar: React.FC<SnackbarProps> = ({
  borderRadius,
  children,
  colors,
  delay,
  trigger,
  dismiss,
}) => {
  setTimeout(() => {
    dismiss();
  }, delay + 2000);

  return (
    <View style={[styles.toastPostionContainer, { marginHorizontal: 20 }]}>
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
    margin: wp(5),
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
