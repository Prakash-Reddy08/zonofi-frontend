import React, { PropsWithChildren } from 'react';
import { ErrorBoundary } from '../error-boundary';
import {
  StatusBar,
  StyleProp,
  View,
  ViewStyle,
  SafeAreaView,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import { isIos } from '@zonofi/common';
import { Toast } from './toast';

type ScreenWrapperProps = PropsWithChildren<{
  containerStyle?: StyleProp<ViewStyle>;
  statusColor?: string;
  backgroundColor?: string;
}>;

export const ScreenWrapper: React.FC<ScreenWrapperProps> = ({
  children,
  containerStyle,
  statusColor = colors['lightTheme'].white,
  backgroundColor = colors['lightTheme'].background,
}) => {
  return (
    <ErrorBoundary>
      {isIos() && (
        <SafeAreaView
          style={[globalStyles.flex0, { backgroundColor: statusColor }]}
        />
      )}

      <SafeAreaView
        style={[globalStyles.flex1, { backgroundColor: backgroundColor }]}
      >
        <View
          style={[
            globalStyles.flex1,
            { backgroundColor: colors['lightTheme'].white },
            containerStyle,
          ]}
        >
          <StatusBar
            backgroundColor={colors['lightTheme'].white}
            barStyle="dark-content"
          />
          {children}
        </View>
        <Toast />
      </SafeAreaView>
    </ErrorBoundary>
  );
};
