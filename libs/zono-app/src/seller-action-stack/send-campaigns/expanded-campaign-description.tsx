import React, { useState } from 'react';
import { Text, View, TouchableOpacity, TextStyle } from 'react-native';
import { globalStyles } from '../../styles';
import { Strings } from '../../constants';

interface ExpandedCampaignDescriptionProps {
  description: string;
  textStyle: TextStyle;
  readTextStyle: TextStyle;
}

export const ExpandedCampaignDescription: React.FC<
  ExpandedCampaignDescriptionProps
> = ({ description, textStyle, readTextStyle }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isTruncated, setIsTruncated] = useState(false);

  const toggleExpanded = () => setIsExpanded(!isExpanded);

  return (
    <View>
      <Text
        numberOfLines={isExpanded ? undefined : 3}
        style={textStyle}
        onTextLayout={(e) => {
          const { lines } = e.nativeEvent;
          if (lines.length > 3 && !isTruncated) {
            setIsTruncated(true);
          }
        }}
      >
        {description}
      </Text>
      {isTruncated && (
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={toggleExpanded}
          style={[globalStyles.mT4]}
        >
          <Text style={readTextStyle}>
            {isExpanded ? Strings.READ_LESS : Strings.READ_MORE}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};
