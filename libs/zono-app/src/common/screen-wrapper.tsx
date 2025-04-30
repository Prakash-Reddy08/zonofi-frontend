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

type ScreenWrapperProps = PropsWithChildren<{
  containerStyle?: StyleProp<ViewStyle>;
}>;

export const ScreenWrapper: React.FC<ScreenWrapperProps> = ({
  children,
  containerStyle,
}) => {
  return (
    <ErrorBoundary>
      <SafeAreaView
        style={[
          globalStyles.flex1,
          { backgroundColor: colors['lightTheme'].white },
        ]}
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
      </SafeAreaView>
    </ErrorBoundary>
  );
};
