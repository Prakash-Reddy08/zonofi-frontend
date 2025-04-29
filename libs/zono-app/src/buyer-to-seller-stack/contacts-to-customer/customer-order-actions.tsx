import React from 'react';
import { View } from 'react-native';
import { Text, TouchableEvent } from '../../common';
import { colors, globalStyles } from '../../styles';
import { SVGS } from '../../assets';
import { useCreateOrderActions } from '../../hooks';

const getIconByType = (type: string, color: string) => {
  switch (type) {
    case 'photo':
      return <SVGS.PhotoBlack fill={color} />;
    case 'camera':
      return <SVGS.CameraBlack fill={color} />;
    case 'csv':
      return <SVGS.CSVfile fill={color} />;
    case 'catalogue':
      return <SVGS.Catalogue fill={color} />;
    default:
      return null;
  }
};

export const CustomerOrderActions: React.FC = () => {
  const { createOrderActions: defaultActions } = useCreateOrderActions();

  const createOrderActions = defaultActions.map((action) => ({
    ...action,
    icon: getIconByType(action.iconType, colors['lightTheme'].brandiesBlue),
  }));

  return (
    <View style={[globalStyles.mH8, globalStyles.gap8]}>
      {createOrderActions.map((item, index) => (
        <View key={index}>
          <TouchableEvent
            activeOpacity={0.7}
            onPress={item?.onPress}
            eventType={item?.eventType}
            style={[
              globalStyles.p16,
              globalStyles.flexRow,
              globalStyles.gap8,
              globalStyles.alignItemsCenter,
              globalStyles.borderRd8,
              index === 0 && globalStyles.mT10,
              { backgroundColor: colors['lightTheme'].lightIceBlue },
            ]}
          >
            {item?.icon}
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                { color: colors['lightTheme'].brandiesBlue },
              ]}
            >
              {item?.text}
            </Text>
          </TouchableEvent>
        </View>
      ))}
    </View>
  );
};
