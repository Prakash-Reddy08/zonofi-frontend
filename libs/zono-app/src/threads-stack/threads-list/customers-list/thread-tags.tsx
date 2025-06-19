import { ThreadTagListItem } from '@zonofi/seller-rtk-store';
import { colors, globalStyles } from '../../../styles';
import React, { useCallback, useMemo, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Tag } from '../../../common';

interface ThreadTagsProps {
  threadTags: ThreadTagListItem[];
}

export const ThreadTags: React.FC<ThreadTagsProps> = ({ threadTags }) => {
  const [isTagsExpanded, setIsTagsExpanded] = useState<boolean>(false);
  const remainingTagsCount = useMemo(
    () => threadTags.length - 2,
    [threadTags.length]
  );

  const onHandleTagExpanded = useCallback(() => {
    setIsTagsExpanded((prev) => !prev);
  }, []);

  if (threadTags.length === 0) return <View />;
  return (
    <TouchableOpacity
      style={[globalStyles.flexRow, globalStyles.flexWrap, globalStyles.gap4]}
      onPress={onHandleTagExpanded}
      disabled={remainingTagsCount <= 0}
    >
      {threadTags
        .slice(0, isTagsExpanded ? remainingTagsCount + 2 : 2)
        .map(({ backgroundColor, color, text, icon: Icon }, index) => (
          <View
            key={index}
            style={[
              globalStyles.flexRowAlCenter,
              globalStyles.pH4,
              globalStyles.borderRd4,
              globalStyles.mT2,
              globalStyles.alignSelfFlexStart,
              globalStyles.gap2,
              {
                backgroundColor,
              },
            ]}
          >
            {Icon && <Icon />}
            <Text style={[globalStyles.ttHovesMedium10, { color }]}>
              {text}
            </Text>
          </View>
        ))}
      {!isTagsExpanded && remainingTagsCount > 0 && (
        <Tag
          key="remaining_count"
          text={`+${remainingTagsCount}`}
          backgroundColor={colors['lightTheme'].snowColor}
          textColor={colors['lightTheme'].black}
          font={globalStyles.ttHovesRegular10}
        />
      )}
    </TouchableOpacity>
  );
};
