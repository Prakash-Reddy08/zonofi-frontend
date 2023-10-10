import * as React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { Route } from '../types';

type Props<T extends Route> = {
  children: () => React.ReactNode;
  style?: StyleProp<ViewStyle>;
};

export function SceneView<T extends Route>({ children, style }: Props<T>) {
  return (
    <View style={[styles.route, StyleSheet.absoluteFill, style]}>
      {children()}
    </View>
  );
}

const styles = StyleSheet.create({
  route: {
    flex: 1,
    overflow: 'hidden',
  },
});
