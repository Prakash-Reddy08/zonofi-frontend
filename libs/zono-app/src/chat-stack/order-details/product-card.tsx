import { camelCase, startCase } from 'lodash';
import React from 'react';
import { Text, View } from 'react-native';
import {
  HeaderWithSub,
  ThreeVerticalSectionsCard,
} from '../../bottom-navigation-stack';
import { Strings } from '../../constants';
import { colors, globalStyles } from '../../styles';
import { OrderDataLine } from '../../types';

interface Props {
  data: OrderDataLine;
}

export const ProductCard: React.FC<Props> = ({ data }) => {
  return (
    <View
      style={[
        globalStyles.borderRd8,
        globalStyles.mH12,
        globalStyles.pV12,
        globalStyles.pH12,
        globalStyles.mV6,
        { backgroundColor: colors['lightTheme'].secondary },
      ]}
    >
      <View style={[globalStyles.pH12]}>
        <ThreeVerticalSectionsCard
          border={true}
          isShowDefaultContainerStyle={false}
          firstSection={
            <View style={[globalStyles.flexColumn]}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold16,
                  { color: colors['lightTheme'].primaryTextBlack },
                ]}
              >
                {startCase(camelCase(data.title))}
              </Text>
            </View>
          }
          secondSection={
            <View
              style={[
                globalStyles.flexRowAlCenterJcSpaceBetn,
                globalStyles.mT4,
              ]}
            >
              <HeaderWithSub
                header={Strings.TOTAL_AMNT.slice(0, -1)}
                sub={data.total.toString()}
              />
              <HeaderWithSub
                header={Strings.PTS}
                sub={data.price?.toString()}
              />
              <HeaderWithSub
                header={Strings.QTY}
                sub={data.newQty?.toString()}
              />
            </View>
          }
        />
      </View>
    </View>
  );
};
