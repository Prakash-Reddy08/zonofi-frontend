import * as React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { Route } from '../types';
import { getTabsCurrentIndex, useAppSelector } from '@zonofi/seller-rtk-store';

type Props<T extends Route> = {
  children: () => React.ReactNode;
  style?: StyleProp<ViewStyle>;
  index: number;
  screenName: string;
};

export function SceneView<T extends Route>({
  children,
  style,
  index,
  screenName,
}: Props<T>) {
  const currentIndex = useAppSelector(getTabsCurrentIndex);
  const focused = currentIndex[screenName] === index;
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
