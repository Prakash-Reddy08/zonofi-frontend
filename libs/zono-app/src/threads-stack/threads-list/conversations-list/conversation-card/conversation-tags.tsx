import { colors, globalStyles } from '../../../../styles';
import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import {
  CustomerLifeCycleColors,
  findTagType,
  TagClassMap,
} from '../conversation-utils';
import { TagsIcon, TagsKey } from '@zonofi/seller-rtk-store';
import { camelCase, startCase } from 'lodash';
import { hash } from '@zonofi/common';

interface ConversationTagsProps {
  customerLifeCyclePaths: string[];
  tags: string[];
}

export const ConversationTags: React.FC<ConversationTagsProps> = ({
  customerLifeCyclePaths,
  tags,
}) => {
  const [showAllTags, setShowAllTags] = useState(false);

  const visibleTags = showAllTags ? tags : tags.slice(0, 2);

  const hasTags = [...customerLifeCyclePaths, ...tags].length > 0;

  return (
    hasTags && (
      <View
        style={[
          globalStyles.flexRowAlCenter,
          globalStyles.mT4,
          globalStyles.gap6,
          globalStyles.flexShrink1,
          globalStyles.flexWrap,
        ]}
      >
        {
          <>
            {customerLifeCyclePaths.map((lc, index) => {
              const key = hash(lc, CustomerLifeCycleColors.length);
              return (
                <View
                  key={index}
                  style={[
                    globalStyles.pH6,
                    globalStyles.pV4,
                    globalStyles.borderRd4,
                    { backgroundColor: CustomerLifeCycleColors[key] },
                  ]}
                >
                  <Text
                    style={[
                      globalStyles.ttHovesDemiBold12,
                      { color: colors['lightTheme'].white },
                    ]}
                  >
                    {startCase(camelCase(lc))}
                  </Text>
                </View>
              );
            })}
            {visibleTags.map((tag, index) => {
              const tagKey = TagClassMap[findTagType(tag)];
              return (
                <View
                  key={index}
                  style={[
                    globalStyles.pH6,
                    globalStyles.pV4,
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
                    {TagsIcon[tagKey?.key as TagsKey]}{' '}
                    {startCase(camelCase(tag))}
                  </Text>
                </View>
              );
            })}
            {tags.length > 2 && !showAllTags && (
              <TouchableOpacity
                activeOpacity={0.7}
                style={[
                  globalStyles.pH6,
                  globalStyles.pV2,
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
                  +{tags.length - 2}
                </Text>
              </TouchableOpacity>
            )}
          </>
        }
      </View>
    )
  );
};
