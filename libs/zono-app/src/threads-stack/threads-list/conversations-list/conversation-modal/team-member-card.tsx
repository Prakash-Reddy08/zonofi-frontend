import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Avatar, Text } from '../../../../common';
import { colors, globalStyles } from '../../../../styles';
import { Strings } from '../../../../locales';
import { TeamMember, UserType } from '@zonofi/seller-rtk-store';

interface TeamMemberCardProps {
  item: TeamMember;
  onPress?: (member: TeamMember) => void;
}

export const TeamMemberCard: React.FC<TeamMemberCardProps> = ({
  item,
  onPress,
}) => {
  const { name = '', userType = '', mobile = '', teamMemberRole = [] } = item;

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={[globalStyles.flexRowAlCenter]}
      onPress={() => onPress?.(item)}
    >
      <Avatar size={40} title={name} />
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
    </TouchableOpacity>
  );
};
