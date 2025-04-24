import React from 'react';
import { SVGS } from '../../assets';
import { Strings } from '../../constants';
import { TrackEventType } from '@zonofi/seller-rtk-store';
import { View } from 'react-native';
import { TouchableEvent, Text } from '../../common';
import { colors, globalStyles } from '../../styles';

interface CustomerOrderActionsProps {}

export const CustomerOrderActions: React.FC<CustomerOrderActionsProps> = () => {
  const createOrderActions = [
    {
      icon: <SVGS.PhotoBlack fill={colors['lightTheme'].brandiesBlue} />,
      text: Strings.CHOOSE_FROM_DEVICE,
      onPress: () => {},
      eventType: TrackEventType.SELECTS_CHOOSE_FROM_DEVICE,
      showLoader: false,
    },
    {
      icon: <SVGS.CameraBlack fill={colors['lightTheme'].brandiesBlue} />,
      text: Strings.TAKE_PHOTO,
      onPress: () => {},
      eventType: TrackEventType.SELECTS_TAKE_PHOTO,
      showLoader: false,
    },
    {
      icon: <SVGS.CSVfile fill={colors['lightTheme'].brandiesBlue} />,
      text: Strings.UPLOAD_FILE,
      onPress: () => {},
      eventType: TrackEventType.SELECTS_UPLOAD_CSV_FILE,
      showLoader: false,
    },
    {
      icon: <SVGS.Catalogue fill={colors['lightTheme'].brandiesBlue} />,
      text: Strings.BROWSE_CATALOGUE,
      onPress: () => {},
      eventType: TrackEventType.SELECTS_CATALOGUE_AND_ORDER,
      showLoader: false,
    },
  ];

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
              globalStyles.borderRd6,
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
