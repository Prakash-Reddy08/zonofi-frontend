import React from 'react';
import { SVGS } from '../assets';
import _ from 'lodash';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { OrderStatus } from '../types';

interface FeedsItemIconProps {
  addInfo: any;
}

export const FeedsItemIcon: React.FC<FeedsItemIconProps> = ({ addInfo }) => {
  const { orderSource = '', status = '' } = addInfo;
  const getIcons = (status: string) => {
    if (!_.isNil(SVGS[status])) {
      const SVG = SVGS[status];
      return <SVG />;
    } else {
      return <SVGS.Created />;
    }
  };

  const getOrderSvg = (type: string) => {
    if (type === 'whatsapp') {
      return <SVGS.FeedWhatsappOrder />;
    } else {
      return <SVGS.FeedManualOrder />;
    }
  };

  return (
    <View>
      {getIcons(status)}
      {status !== OrderStatus.BILLED && (
        <View
          style={[
            {
              bottom: -2,
              right: -2,
              padding: 0.5,
              backgroundColor: colors['lightTheme'].white,
            },
            globalStyles.posAbsolute,
            globalStyles.flexRowAlCenterJcCenter,
            globalStyles.borderRd100,
          ]}
        >
          {getOrderSvg(orderSource)}
        </View>
      )}
    </View>
  );
};
