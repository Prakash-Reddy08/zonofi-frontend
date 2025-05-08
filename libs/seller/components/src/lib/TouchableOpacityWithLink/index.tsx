import { useState } from 'react';
import { Text, Platform, TouchableOpacity } from 'react-native';
import { useLinkProps } from '@react-navigation/native';

const TouchableOpacityWithLink = ({ to, action, children, ...rest }) => {
  const { onPress, ...props } = useLinkProps({ to, action });
  const { containerStyle, isSelectedChannelId } = rest;

  const [isHovered, setIsHovered] = useState(false);

  if (Platform.OS === 'web') {
    // It's important to use a `View` or `Text` on web instead of `TouchableX`
    // Otherwise React Native for Web omits the `onClick` prop that's passed
    // You'll also need to pass `onPress` as `onClick` to the `View`
    // You can add hover effects using `onMouseEnter` and `onMouseLeave`
    return (
      <TouchableOpacity
        //@ts-ignore
        onClick={onPress}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={[
          containerStyle,
          {
            transitionDuration: '150ms',
            // opacity: isHovered ? 0.5 : 1,
            backgroundColor: isSelectedChannelId
              ? '#1a1b23'
              : isHovered
              ? '#1a1b23a6'
              : 'transparent',
          },
        ]}
        {...props}
        {...rest}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[rest.containerStyle]}
      {...props}
      {...rest}
    >
      <Text>{children}</Text>
    </TouchableOpacity>
  );
};

export default TouchableOpacityWithLink;
