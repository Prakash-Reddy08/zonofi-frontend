import React from 'react';
import { View, TouchableOpacity, Image } from 'react-native';
import { Divider } from 'react-native-paper';
import { PrincipalInvite } from '@zonofi/seller-rtk-store';
import { Avatar, Text } from '../common';
import { titleTruncate } from '@zonofi/common';
import { colors, globalStyles } from '../styles';
import { getFormattedName } from '../helpers';
import { Strings } from '../locales';
import { SVGS } from '../assets';

interface InviteItem extends PrincipalInvite {
  selected?: boolean;
}

interface InviteCardProps {
  item: InviteItem;
  index: number;
  onViewDetailsPress?: (item: InviteItem) => void;
  onConnectNow: (item: InviteItem) => void;
}
const IMAGE_DIMENTION = 60;

export const PrincipalInviteCard: React.FC<InviteCardProps> = ({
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
              {titleTruncate(
                getFormattedName(
                  String(item?.customerDetails?.distributorCode),
                ),
                30,
              )}
            </Text>
          </Text>
        </View>
        <View style={{ width: IMAGE_DIMENTION, height: IMAGE_DIMENTION }}>
          {item?.profilePic && (
            <Image
              source={{ uri: item?.profilePic }}
              style={{
                width: IMAGE_DIMENTION,
                height: IMAGE_DIMENTION,
                resizeMode: 'contain',
              }}
            />
          )}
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
            profileUrl={item?.senderWorkspace?.profilePic}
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
              onPress={() => onViewDetailsPress?.(item)}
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
