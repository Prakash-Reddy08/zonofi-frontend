import React from 'react';
import { TouchableOpacity, View, Text } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { SVGS } from '../../assets';
import Icon from 'react-native-easy-icon';
import { ACTUAL_WIDTH } from '../../constants';
import { CollectMediaItem } from '../../types';

interface MediaFileItemProps {
  item: CollectMediaItem;
  selectedFileName?: string;
  isParse?: boolean;
  onSelectMediaPress?: (item: CollectMediaItem) => void;
  onMediaThreeDotPress?: (item: CollectMediaItem) => void;
  isDisable?: boolean;
  needThreeDot?: boolean;
  needSpace?: boolean;
}

export const MediaFileItem: React.FC<MediaFileItemProps> = ({
  item,
  selectedFileName,
  isParse = false,
  onSelectMediaPress,
  onMediaThreeDotPress,
  isDisable = false,
  needThreeDot = true,
  needSpace = true,
}) => {
  const isSelected = selectedFileName === item?.name;
  const isSelectedAndParsed = isSelected && isParse;

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={[
        isSelected ? globalStyles.borderWidth2 : globalStyles.borderWidth1,
        globalStyles.borderRd4,
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.pL8,
        globalStyles.pR6,
        globalStyles.pV6,
        needSpace && globalStyles.mT12,
        {
          borderColor: isSelected
            ? colors.lightTheme.brandiesBlue
            : colors.lightTheme.mistGray,
        },
      ]}
      onPress={() => onSelectMediaPress?.(item)}
      disabled={isDisable}
    >
      <View style={[globalStyles.flexRowAlCenter]}>
        {isSelectedAndParsed ? (
          <Icon
            type={'ionicon'}
            name={'checkmark-circle'}
            size={16}
            color={colors.lightTheme.checkGreen}
          />
        ) : (
          <SVGS.ImageFrame />
        )}

        <Text
          style={[
            globalStyles.ttHovesRegular12,
            globalStyles.mL4,
            {
              color: colors.lightTheme.jetBlack,
              maxWidth: ACTUAL_WIDTH * 0.5,
            },
          ]}
          numberOfLines={1}
          ellipsizeMode="tail"
        >
          {item?.name || ''}
        </Text>
      </View>
      {needThreeDot && (
        <TouchableOpacity
          activeOpacity={0.7}
          hitSlop={globalStyles.hitSlopStyle}
          onPress={() => onMediaThreeDotPress?.(item)}
        >
          <SVGS.MenuList />
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
};
