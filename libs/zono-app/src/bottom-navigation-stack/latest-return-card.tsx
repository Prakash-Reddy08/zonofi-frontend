import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { colors, fonts, globalStyles } from '../styles';
import { Avatar, Divider } from 'react-native-paper';
import { SVGS } from '../assets';
import Icon from 'react-native-easy-icon';

interface LatestReturnCardProps {
  isLatest: boolean;
}

export const LatestReturnCard: React.FC<LatestReturnCardProps> = ({
  isLatest = true,
}) => {
  return (
    <View
      style={[
        // globalStyles.flex1,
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
            Latest Return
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
              View all Returns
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
            Return On 27/04/2023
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
            #X98BO3P
          </Text>
        </View>
        <HeaderWithSub header="Batch Count" sub="50" />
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
        <View style={[globalStyles.flexRowAlCenterJcCenter]}>
          <Avatar.Image
            source={{
              uri: `https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cmFuZG9tJTIwcGVvcGxlfGVufDB8fDB8fHww&w=1000&q=80`,
            }}
            size={40}
            style={[globalStyles.mH12]}
          />
          <HeaderWithSub
            header="Return To CFA"
            sub="Yaditasri Haldar"
            subPositionEnd={false}
          />
        </View>

        <HeaderWithSub header="Invoice Amount" sub="₹20,854" />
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

interface HeaderWithSubProps {
  header: string;
  sub: string;
  subPositionEnd?: boolean;
}
const HeaderWithSub: React.FC<HeaderWithSubProps> = ({
  header,
  sub,
  subPositionEnd = true,
}) => {
  return (
    <View
      style={{
        flexDirection: 'column',
        alignItems: subPositionEnd ? 'flex-end' : 'flex-start',
      }}
    >
      <Text
        style={[
          globalStyles.poppinMedium12,
          {
            color: colors['lightTheme'].textSecondary,
          },
        ]}
      >
        {header}
      </Text>
      <Text
        style={[
          globalStyles.poppinMedium16,
          globalStyles.mT2,
          {
            color: colors['lightTheme'].textPrimary,
          },
        ]}
      >
        {sub}
      </Text>
    </View>
  );
};
