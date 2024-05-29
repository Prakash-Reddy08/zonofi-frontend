import React from 'react';
import { View, Text, TouchableOpacity, Pressable } from 'react-native';
import {
  Avatar,
  SVGS,
  Strings,
  colors,
  getFormattedName,
  globalStyles,
} from '@zonofi/zono-app';
import { Divider } from 'react-native-paper';

interface InviteCardProps {
  item: {
    senderWorkspace?: {
      spaceName?: string;
    };
    customerDetails?: {
      distributorCode?: string;
    };
    inviteeUser?: {
      firstName?: string;
      profilePic?: string;
    };
    selected?: boolean;
  };
  index: number;
  onViewDetailsPress?: (item: any) => void;
  onConnectNow: (item: any) => void;
}

const PrincipalInviteCard: React.FC<InviteCardProps> = ({
  item,
  index,
  onConnectNow,
  onViewDetailsPress,
}) => {
  return (
    <View
      style={[
        globalStyles.pH20,
        globalStyles.borderRd16,
        globalStyles.mH16,
        globalStyles.mB12,
        globalStyles.borderWidth1,
        {
          borderColor: colors['lightTheme'].background,
          backgroundColor: colors['lightTheme'].white,
        },
      ]}
    >
      <View
        style={[globalStyles.pV20, globalStyles.flexRowAlCenterJcSpaceBetn]}
      >
        <View>
          <Text
            style={[
              globalStyles.ttHovesDemiBold18,
              { color: colors['lightTheme'].primaryTextBlack },
            ]}
          >
            {getFormattedName(item?.senderWorkspace?.spaceName)}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              globalStyles.mT4,
              { color: colors['lightTheme'].textSecondaryGRey },
            ]}
          >
            {`${Strings.ID} `}
            <Text style={{ color: colors['lightTheme'].textSecondary }}>
              {item?.customerDetails?.distributorCode}
            </Text>
          </Text>
        </View>
      </View>
      <Divider
        style={[
          globalStyles.divider,
          globalStyles.mH4,
          { backgroundColor: colors['lightTheme'].background },
        ]}
      />
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
        <View style={[globalStyles.pV20, globalStyles.flexRowAlCenter]}>
          <Avatar
            title={item?.inviteeUser?.firstName}
            profileUrl={item?.inviteeUser?.profilePic}
            styles={[{ marginHorizontal: 0 }]}
          />
          <View style={[globalStyles.mL12]}>
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                globalStyles.lineHeight18,
                {
                  color: colors['lightTheme'].tertiaryTextBlack,
                },
              ]}
            >
              {getFormattedName(item?.inviteeUser?.firstName || '')}
            </Text>

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => onViewDetailsPress(item)}
            >
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  globalStyles.lineHeight14,
                  globalStyles.mT4,
                  {
                    color: colors['lightTheme'].brandiesBlue,
                    letterSpacing: -0.12,
                  },
                ]}
              >
                {Strings.VIEW_DETS}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <View>
          {item?.selected ? (
            <View
              style={[
                globalStyles.pV8,
                globalStyles.pH12,
                globalStyles.borderRd20,
                globalStyles.borderWidth1,
                globalStyles.flexRowAlCenter,
                {
                  borderColor: colors['lightTheme'].checkGreen,
                },
              ]}
            >
              <SVGS.Verified />
              <Text
                style={[
                  globalStyles.ttHovesDemiBold14,
                  globalStyles.mL3,
                  {
                    color: colors['lightTheme'].checkGreen,
                  },
                ]}
              >
                {Strings.CONNECTED}
              </Text>
            </View>
          ) : (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => onConnectNow(item)}
              style={[
                globalStyles.pV8,
                globalStyles.pH12,
                globalStyles.borderRd16,
                {
                  backgroundColor: colors['lightTheme'].black,
                },
              ]}
            >
              <Text
                style={[
                  globalStyles.ttHovesDemiBold14,
                  {
                    color: colors['lightTheme'].white,
                  },
                ]}
              >
                {Strings.CONNECT_NOW}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
};

export default PrincipalInviteCard;
