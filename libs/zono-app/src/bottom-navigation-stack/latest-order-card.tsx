import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import { HeaderWithSub } from './header-with-sub';

interface LatestOrderCardProps {
  isLatest: boolean;
}

export const LatestOrderCard: React.FC<LatestOrderCardProps> = ({
  isLatest = true,
}) => {
  return (
    <View
      style={[
        globalStyles.pH12,
        globalStyles.pV16,
        globalStyles.mV12,
        globalStyles.borderRd8,
        {
          backgroundColor: colors['lightTheme'].secondary,
        },
      ]}
    >
      {isLatest && (
        <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
          <Text
            style={[
              globalStyles.poppinBold16,
              {
                color: colors['lightTheme'].textPrimary,
              },
            ]}
          >
            Latest Order
          </Text>
          <TouchableOpacity style={[globalStyles.flexRowAlCenterJcCenter]}>
            <Text
              style={[
                globalStyles.poppinSemiBold12,
                {
                  color: colors['lightTheme'].brandiesBlue,
                },
              ]}
            >
              View all Orders
            </Text>
            <Icon
              type="antdesign"
              name="right"
              color={colors['lightTheme'].brandiesBlue}
              size={12}
            />
          </TouchableOpacity>
        </View>
      )}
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
            Ordered On 27/04/2023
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
        <HeaderWithSub header="PO Number" sub="TNQ9Y6M2NK" />
      </View>
      <Divider
        style={{
          backgroundColor: 'rgba(223, 224, 224, 0.5)',
          height: 1,
          marginTop: 10,
        }}
      />
      <View
        style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT12]}
      >
        <HeaderWithSub
          header="ERP Number"
          sub="R82WKJCR9P"
          subPositionEnd={false}
        />
        <HeaderWithSub header="SKU Count" sub="65" subPositionEnd={false} />
        <HeaderWithSub header="Order Amount" sub="₹20,854" />
      </View>
      <Divider
        style={{
          backgroundColor: 'rgba(223, 224, 224, 0.5)',
          height: 1,
          marginTop: 10,
        }}
      />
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
            Upload Return
          </Text>
          <Text
            style={[
              globalStyles.poppinMedium14,
              { color: colors['lightTheme'].persianIndigo },
              globalStyles.mL12,
            ]}
          >
            Invoiced
          </Text>
        </View>
      </View>
    </View>
  );
};
