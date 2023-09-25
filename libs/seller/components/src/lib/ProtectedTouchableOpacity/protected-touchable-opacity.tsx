import React, { FC, ReactNode } from 'react';
import { TouchableOpacity, StyleProp, ViewStyle } from 'react-native';
import { useAppSelector, getUserPermissions } from '@zonofi/seller-rtk-store';
import _ from 'lodash';

interface ProtectedTouchableOpacityProps {
  disabled?: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
  permissions?: string[];
}

export const ProtectedTouchableOpacity: FC<ProtectedTouchableOpacityProps> = ({
  disabled,
  onPress,
  style,
  children,
  permissions,
}) => {
  const userPermissions = useAppSelector(getUserPermissions);
  // console.log(
  //   permissions,
  //   'this is a test 1',
  //   permissions && permissions.some((item) => userPermissions?.includes(item)),
  //   userPermissions
  // );
  if (
    permissions &&
    !_.isEmpty(permissions) &&
    !permissions.some((item) => userPermissions?.includes(item))
  ) {
    return null;
  }

  return (
    <TouchableOpacity
      style={[{ marginHorizontal: 20 }, style]}
      disabled={disabled}
      onPress={onPress}
    >
      {children}
    </TouchableOpacity>
  );
};

export default ProtectedTouchableOpacity;
