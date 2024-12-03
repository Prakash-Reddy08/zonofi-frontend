import React from 'react';
import { TouchableOpacity, TouchableOpacityProps } from 'react-native';
import { useAppSelector, getUserPermissions } from '@zonofi/seller-rtk-store';
import _ from 'lodash';

interface ProtectedTouchableOpacityProps extends TouchableOpacityProps {
  permissions?: string[];
}

export const ProtectedTouchableOpacity: React.FC<
  ProtectedTouchableOpacityProps
> = ({ permissions = [], children, ...props }) => {
  const userPermissions = useAppSelector(getUserPermissions);
  if (
    permissions &&
    !_.isEmpty(permissions) &&
    !permissions.some((item) => userPermissions?.includes(item))
  ) {
    return null;
  }

  return <TouchableOpacity {...props}>{children}</TouchableOpacity>;
};

export default ProtectedTouchableOpacity;
