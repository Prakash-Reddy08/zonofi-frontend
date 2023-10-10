import React from 'react';
import { Route } from '../types';

const SceneComponent = React.memo(
  <T extends { component: React.ComponentType<any> }>({
    component,
    ...rest
  }: T) => {
    return React.createElement(component, rest);
  }
);

export const SceneMap = <T extends any>(scenes: {
  [key: string]: React.ComponentType<T>;
}) => {
  return (route: Route) => (
    <SceneComponent key={route.key} component={scenes[route.key]} />
  );
};
