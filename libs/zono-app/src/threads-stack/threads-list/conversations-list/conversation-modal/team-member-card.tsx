import React from 'react';
import { View } from 'react-native';
import { Avatar, Divider, Text, TouchableEvent } from '../../../../common';
import { colors, globalStyles } from '../../../../styles';
import { Strings } from '../../../../locales';
import { TeamMember, UserType } from '@zonofi/seller-rtk-store';
import { ACTUAL_WIDTH } from '../../../../constants';
import { ActivityIndicator } from 'react-native-paper';
import { SVGS } from 'libs/zono-app/src/assets';

interface TeamMemberCardProps {
  item: TeamMember;
  isNotLast?: boolean;
  onPress?: (member: TeamMember) => void;
  isDisable?: boolean;
  isLoading?: boolean;
  showRemove?: boolean;
  onRemovePress?: (member: TeamMember) => void;
  removeLoading?: boolean;
}

export const TeamMemberCard: React.FC<TeamMemberCardProps> = ({
  item,
  isNotLast = false,
  onPress,
  isDisable = false,
  isLoading = false,
  showRemove = false,
  onRemovePress,
  removeLoading = false,
}) => {
  const { name = '', userType = '', mobile = '', teamMemberRole = [] } = item;

  return (
    <>
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
        <TouchableEvent
          activeOpacity={0.7}
          style={[globalStyles.flexRowAlCenter]}
          onPress={() => onPress?.(item)}
          disabled={isDisable}
        >
          {isLoading ? (
            <ActivityIndicator
              size="small"
              color={colors['lightTheme'].jetBlack}
              style={[globalStyles.pH20]}
            />
          ) : (
            <Avatar size={40} title={name} />
          )}
          <View style={[globalStyles.gap2]}>
            <Text
              style={[
                globalStyles.ttHovesDemiBold16,
                { color: colors['lightTheme'].ironGray },
              ]}
            >
              {name}
            </Text>

            {mobile ? (
              <Text
                style={[
                  globalStyles.ttHovesRegular14,
                  { color: colors['lightTheme'].dimGray },
                ]}
              >{`+91 ${mobile?.slice(3)} ${Strings.DOT_SEPERATOR_M} ${
                userType === null
                  ? 'Team Owner'
                  : userType === UserType.MEMBER_S
                    ? 'Member'
                    : userType
              } ${Strings.DOT_SEPERATOR_M} ${teamMemberRole?.[0]?.title}`}</Text>
            ) : null}
          </View>
        </TouchableEvent>
        {showRemove &&
          (removeLoading ? (
            <ActivityIndicator
              size={18}
              color={colors['lightTheme'].red70Opacity}
              style={[globalStyles.pH18]}
            />
          ) : (
            <TouchableEvent
              style={[globalStyles.mR10]}
              hitSlop={globalStyles.hitSlopStyle}
              onPress={() => onRemovePress?.(item)}
            >
              <SVGS.RemoveThread />
            </TouchableEvent>
          ))}
      </View>
      {isNotLast && (
        <Divider
          style={[
            globalStyles.alignSelfFlexEnd,
            globalStyles.mV12,
            {
              backgroundColor: colors['lightTheme'].snowColor,
              width: ACTUAL_WIDTH * 0.74,
            },
          ]}
        />
      )}
    </>
  );
};
