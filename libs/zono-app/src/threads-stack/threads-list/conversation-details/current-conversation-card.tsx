import React, { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { camelCase, startCase } from 'lodash';
import { colors, globalStyles } from '../../../styles';
import { Text, TouchableEvent } from '../../../common';
import {
  findStatusCategory,
  findTagType,
  StatusClassMap,
  TagClassMap,
} from '../conversations-list';
import { ConversationData, TagsIcon, TagsKey } from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';
import { Strings } from '../../../locales';
import { SVGS } from 'libs/zono-app/src/assets';

interface CurrentConversationCard {
  conversation: ConversationData;
  onAssignMemberPress: () => void;
  onAddTagPress?: () => void;
  needRemoveTag?: boolean;
  onRemoveTagPress?: (tagName: string) => void;
}

export const CurrentConversationCard: React.FC<CurrentConversationCard> = ({
  conversation,
  onAssignMemberPress,
  onAddTagPress,
  needRemoveTag = true,
  onRemoveTagPress,
}) => {
  const { status = '', summary = '', metadata } = conversation || {};
  const { tags = [], assignedTo = [] } = metadata || {};
  const [showAllTags, setShowAllTags] = useState(false);

  const statusClass = StatusClassMap[findStatusCategory(status)];
  const visibleTags = showAllTags ? tags : tags?.slice(0, 2);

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

      <View
        style={[
          globalStyles.flexRowAlCenter,
          globalStyles.gap6,
          globalStyles.flexShrink1,
          globalStyles.flexWrap,
        ]}
      >
        {tags?.length > 0 && (
          <View
            style={[
              globalStyles.gap6,
              globalStyles.mT4,
              globalStyles.flexShrink1,
              globalStyles.flexWrap,
              globalStyles.flexRowAlCenter,
            ]}
          >
            {visibleTags?.map((tag, index) => {
              const tagKey = TagClassMap[findTagType(tag)];

              return (
                <View
                  key={index}
                  style={[
                    globalStyles.pH6,
                    globalStyles.pV4,
                    globalStyles.borderRd4,
                    globalStyles.flexRowAlCenter,
                    globalStyles.gap6,
                    { backgroundColor: tagKey.backgroundColor },
                  ]}
                >
                  <Text
                    style={[
                      globalStyles.ttHovesDemiBold12,
                      { color: tagKey.color },
                    ]}
                  >
                    {TagsIcon[tagKey?.key as TagsKey]}{' '}
                    {startCase(camelCase(tag))}
                  </Text>
                  {needRemoveTag && (
                    <TouchableEvent onPress={() => onRemoveTagPress?.(tag)}>
                      <SVGS.CrossBlack width={18} height={18} />
                    </TouchableEvent>
                  )}
                </View>
              );
            })}
          </View>
        )}

        {tags?.length > 2 && !showAllTags && (
          <TouchableEvent
            style={[
              globalStyles.pH6,
              globalStyles.pV4,
              globalStyles.borderRd4,
              { backgroundColor: colors['lightTheme'].black },
            ]}
            onPress={() => setShowAllTags(true)}
          >
            <Text
              style={[
                globalStyles.ttHovesDemiBold12,
                { color: colors['lightTheme'].white },
              ]}
            >
              +{tags?.length - 2}
            </Text>
          </TouchableEvent>
        )}

        <TouchableEvent
          onPress={onAddTagPress}
          style={[
            globalStyles.pH8,
            globalStyles.pV4,
            globalStyles.mT4,
            globalStyles.gap4,
            globalStyles.borderRd4,
            globalStyles.flexRowAlCenter,
            { backgroundColor: colors['lightTheme'].cyanLight },
          ]}
        >
          <Icon
            type={'feather'}
            name={'plus-circle'}
            size={14}
            color={colors['lightTheme'].dodgerBlue}
          />
          <Text
            style={[
              globalStyles.ttHovesDemiBold12,
              { color: colors['lightTheme'].dodgerBlue },
            ]}
          >
            {'Add Tag'}
          </Text>
        </TouchableEvent>
      </View>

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
            {assignedTo?.map(({ teamMemberName }) => teamMemberName).join(', ')}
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
