import React from 'react';
import { Route } from '../types';

const SceneComponent = React.memo(
  <
    T extends {
      component: React.ComponentType<any>;
      absoluteHeaderHeight?: number;
    },
  >({
    component,
    ...rest
  }: T) => {
    return React.createElement(component, rest);
  }
);

export const SceneMap = <T extends any>(scenes: {
  [key: string]: React.ComponentType<T>;
}) => {
  return (route: Route, absoluteHeaderHeight?: number) => (
    <SceneComponent
      key={route.key}
      component={scenes[route.key]}
      absoluteHeaderHeight={absoluteHeaderHeight}
    />
  );
};
