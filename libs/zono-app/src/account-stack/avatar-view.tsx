import { Image, TouchableOpacity, View } from 'react-native';
import { SVGS } from '../assets';
import { colors, globalStyles } from '../styles';
import React from 'react';
import { StringNullableChain, isEmpty } from 'lodash';
import { ACTUAL_WIDTH } from '../constants';
import { Tag } from '../common';

interface AvatarProps {
  onPress: () => void;
  profilePicUrl: string;
  profilePicTag: string;
}

const IMAGE_DIMENTION = ACTUAL_WIDTH * 0.3;

export const AvatarView: React.FC<AvatarProps> = ({
  onPress,
  profilePicUrl,
  profilePicTag,
}) => {
  return (
    <TouchableOpacity
      style={[globalStyles.alignItemsCenter, globalStyles.borderRd50]}
      onPress={onPress}
    >
      {isEmpty(profilePicUrl) ? (
        // @ts-ignore
        <SVGS.EmptyAvatar width={IMAGE_DIMENTION} height={IMAGE_DIMENTION} />
      ) : (
        <Image
          source={{ uri: profilePicUrl }}
          style={[
            globalStyles.borderRd100,
            {
              width: IMAGE_DIMENTION,
              height: IMAGE_DIMENTION,
            },
          ]}
          resizeMode="cover"
        />
      )}
      <Tag
        backgroundColor={colors['lightTheme'].grannyApple}
        textColor={colors['lightTheme'].oxley}
        text={profilePicTag}
        variant='small'
        containerStyle={[
          globalStyles.posAbsolute,
          globalStyles.posLeft0,
          globalStyles.posBottom10,
          globalStyles.borderRd50,
          globalStyles.borderSolid,
          globalStyles.pV2,
          { borderColor: colors['lightTheme'].cosmicLatte, bottom: 10 },
        ]}
      />
      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posTop50,
          globalStyles.posRightMin20,
          globalStyles.borderSolid3,
          globalStyles.borderRd50,
          globalStyles.p5,
          {
            backgroundColor: colors['lightTheme'].secondary,
            borderColor: colors['lightTheme'].grey97Opacity,
          },
        ]}
      >
        <SVGS.CameraIcon />
      </View>
    </TouchableOpacity>
  );
};
