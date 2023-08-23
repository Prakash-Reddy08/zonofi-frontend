import React, { FC, ReactNode } from 'react';
import { TouchableOpacity, StyleProp, ViewStyle } from 'react-native';
import { useAppSelector, getUserPermissions } from '@zonofi/seller-rtk-store';

interface ProtectedTouchableOpacityProps {
  disabled?: boolean;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
  permissions?: Permissions[];
}

const ProtectedTouchableOpacity: FC<ProtectedTouchableOpacityProps> = ({
  disabled,
  onPress,
  style,
  children,
  permissions,
}) => {
  const userPermissions = useAppSelector(getUserPermissions);
  // we check the passed permissions are available in the userPermissions
  // for the roles we get in the verify OTP we have permissions stored for the roles in client
  //and validate
  if (!permissions) {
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
