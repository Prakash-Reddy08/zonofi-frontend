import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { camelCase, startCase } from 'lodash';
import { colors, globalStyles } from '../../../styles';
import { Text } from '../../../common';
import {
  findStatusCategory,
  findTagType,
  StatusClassMap,
  TagClassMap,
} from '../conversations-list';
import { ConversationData, TagsIcon, TagsKey } from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';
import { Strings } from '../../../locales';

interface CurrentConversationCard {
  conversation: ConversationData;
  onAssignMemberPress: () => void;
}

export const CurrentConversationCard: React.FC<CurrentConversationCard> = ({
  conversation,
  onAssignMemberPress,
}) => {
  const {
    status = '',
    summary = '',
    metadata: { assignedTo = [], tags = [] },
  } = conversation;

  const statusClass = StatusClassMap[findStatusCategory(status)];

  return (
    <View
      style={[
        globalStyles.pH20,
        globalStyles.pB20,
        globalStyles.gap16,
        globalStyles.borderWidth1,
        globalStyles.borderRdBottom12,
        {
          backgroundColor: colors['lightTheme'].white,
          borderBottomColor: colors['lightTheme'].mistGray,
          borderTopColor: colors['lightTheme'].white,
          borderLeftColor: colors['lightTheme'].white,
          borderRightColor: colors['lightTheme'].white,
        },
      ]}
    >
      <Text
        style={[globalStyles.ttHovesDemiBold12, { color: statusClass?.color }]}
      >
        {startCase(status)}
      </Text>
      <View
        style={[
          globalStyles.borderBWith1,
          {
            borderStyle: 'dashed',
            borderColor: colors['lightTheme'].ashGray,
          },
        ]}
      />
      {summary && (
        <Text
          style={[
            globalStyles.ttHovesDemiBold20,
            { color: colors['lightTheme'].jetBlack },
          ]}
        >
          {summary}
        </Text>
      )}
      {tags.length > 0 && (
        <View
          style={[
            globalStyles.flexRowAlCenter,
            globalStyles.mT4,
            globalStyles.gap6,
          ]}
        >
          {tags?.map((tag, index) => {
            const tagKey = TagClassMap[findTagType(tag)];

            return (
              <View
                key={index}
                style={[
                  globalStyles.pH6,
                  globalStyles.pV2,
                  globalStyles.borderRd4,
                  { backgroundColor: tagKey.backgroundColor },
                ]}
              >
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold12,
                    { color: tagKey.color },
                  ]}
                >
                  {TagsIcon[tagKey?.key as TagsKey]} {startCase(camelCase(tag))}
                </Text>
              </View>
            );
          })}
        </View>
      )}

      {assignedTo?.length === 0 ? (
        <TouchableOpacity
          activeOpacity={0.7}
          style={[
            globalStyles.flexRowAlCenter,
            globalStyles.alignSelfFlexStart,
            globalStyles.pH12,
            globalStyles.pV8,
            globalStyles.borderRd50,
            globalStyles.gap6,
            { backgroundColor: colors['lightTheme'].black },
          ]}
          onPress={onAssignMemberPress}
        >
          <Icon
            type={'simple-line-icon'}
            name={'plus'}
            color={colors['lightTheme'].white}
          />
          <Text
            style={[
              globalStyles.ttHovesDemiBold14,
              { color: colors['lightTheme'].white },
            ]}
          >
            {Strings.ASSIGN_TEAM_MEMBER_LOWER}
          </Text>
        </TouchableOpacity>
      ) : (
        <View
          style={[
            globalStyles.flexRowAlCenter,
            globalStyles.gap4,
            globalStyles.flexShrink1,
            globalStyles.flexWrap,
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              { color: colors['lightTheme'].dimGray },
            ]}
          >
            {Strings.AASIGNED_TO}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              { color: colors['lightTheme'].jetBlack },
            ]}
          >
            {assignedTo.map(({ teamMemberName }) => teamMemberName).join(', ')}
          </Text>
          <TouchableOpacity
            hitSlop={globalStyles.hitSlopStyle}
            activeOpacity={0.7}
            onPress={onAssignMemberPress}
          >
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                { color: colors['lightTheme'].brandiesBlue },
              ]}
            >
              {Strings.MODIFY}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};
