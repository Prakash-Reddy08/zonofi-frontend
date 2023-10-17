import * as React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { Route } from '../types';
import { getTabsCurrentIndex, useAppSelector } from '@zonofi/seller-rtk-store';

type Props<T extends Route> = {
  children: () => React.ReactNode;
  style?: StyleProp<ViewStyle>;
  index: number;
};

export function SceneView<T extends Route>({
  children,
  style,
  index,
}: Props<T>) {
  const currentIndex = useAppSelector(getTabsCurrentIndex);
  const focused = currentIndex === index;
  return (
    <View style={[styles.route, StyleSheet.absoluteFill, style]}>
      {focused ? children() : null}
    </View>
  );
}

const styles = StyleSheet.create({
  route: {
    flex: 1,
    overflow: 'hidden',
  },
});
