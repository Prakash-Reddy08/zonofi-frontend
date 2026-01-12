import React from 'react';
import { Icon } from '@iconify/react';

const TYPE_MAP = {
  material: 'mdi',
  'material-community': 'mdi',
  ionicon: 'ion',
  feather: 'feather',
  antdesign: 'ant-design',
  fontawesome: 'fa',
  entypo: 'entypo',
};

export default function EasyIcon({
  type = 'mdi',
  name,
  size = 24,
  color = 'currentColor',
  style,
  onPress,
  ...props
}) {
  const resolvedType = TYPE_MAP[type] ?? type;
  const iconName = `${resolvedType}:${name}`;

  try {
    return (
      <Icon
        icon={iconName}
        width={size}
        height={size}
        color={color}
        style={style}
        onClick={onPress}
        {...props}
      />
    );
  } catch {
    return (
      <span
        {...props}
        style={{
          fontSize: size,
          color,
          fontFamily: 'monospace',
          ...style,
        }}
      >
        ⭐
      </span>
    );
  }
}
