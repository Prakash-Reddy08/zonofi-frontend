import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { HeaderWithSub } from './header-with-sub';
import { Strings } from '../constants';
import { ThreeVerticalSectionsCard } from './three-vertical-sections-card';

interface TrackPOCardProps {
  onPress?: () => void;
}
const states = {
  upload: 'Upload Return',
  invoiced: 'Invoiced',
};
const ICON_SIZE = 12;
export const TrackPOCard: React.FC<TrackPOCardProps> = ({ onPress }) => {
  return (
    <ThreeVerticalSectionsCard
      onPress={onPress}
      firstSection={
        <View
          style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT12]}
        >
          <View>
            <Text
              style={[
                globalStyles.poppinMedium12,
                {
                  color: colors['lightTheme'].textSecondary,
                },
              ]}
            >
              {Strings.ORDER_DATE_X.replace('X', '27/04/2023')}
            </Text>
            <Text
              style={[
                globalStyles.mT2,
                globalStyles.poppinSemiBold16,
                {
                  color: colors['lightTheme'].crayolaBlue,
                },
              ]}
            >
              #SDQTBY85
            </Text>
          </View>
          <HeaderWithSub header={Strings.SKU_COUNT} sub="29" />
        </View>
      }
      secondSection={
        <View
          style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT12]}
        >
          <HeaderWithSub
            header={Strings.INVOICE_QTY}
            sub="29"
            subPositionEnd={false}
          />
          <HeaderWithSub
            header={Strings.INVD_AMT}
            sub={Strings.RUPEE_X.replace('X', '15,239')}
            subPositionEnd={false}
          />
          <HeaderWithSub header={Strings.ORDER_AMOUNT} sub="₹20,854" />
        </View>
      }
      thirdSection={
        <View
          style={[globalStyles.mT12, globalStyles.flexRowAlCenterJcSpaceBetn]}
        >
          <View style={[globalStyles.flexRow]}>
            <Text
              style={[
                globalStyles.poppinMedium14,
                { color: colors['lightTheme'].metallicSunburst },
              ]}
            >
              {states.upload}
            </Text>
            <Text
              style={[
                globalStyles.poppinMedium14,
                { color: colors['lightTheme'].persianIndigo },
                globalStyles.mL12,
              ]}
            >
              {states.invoiced}
            </Text>
          </View>
        </View>
      }
    />
  );
};
