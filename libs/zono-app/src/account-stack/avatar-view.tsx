import { Image, TouchableOpacity, View } from 'react-native';
import { SVGS } from '../assets';
import { colors, globalStyles } from '../styles';
import React from 'react';
import { isEmpty } from 'lodash';
import { ACTUAL_WIDTH, Strings } from '../constants';
import { Tag } from '../common';
import { getUserData, useAppSelector } from '@zonofi/seller-rtk-store';
import { useGetLoggedInUserType } from '../helpers';
import { LoggedInUserType } from '../types';

interface AvatarProps {
  onPress?: () => void;
  profilePicUrl: string;
  hideCameraIcon?: boolean;
  showPicTag?: boolean;
}

const IMAGE_DIMENTION = ACTUAL_WIDTH * 0.3;

export const AvatarView: React.FC<AvatarProps> = ({
  onPress,
  profilePicUrl,
  hideCameraIcon = false,
  showPicTag = true,
}) => {
  const userData = useAppSelector(getUserData);
  const loggedInUserType = useGetLoggedInUserType();

  const profilePicTag = React.useMemo(() => {
    let tag = userData?.workspaceRoles?.[0];

    if (
      userData?.workspaceRoles?.length > 1 &&
      loggedInUserType === LoggedInUserType.CFA
    ) {
      if (userData.workspaceRoles[0] === Strings.ADM) {
        tag = `${Strings.ADMIN}/${userData.workspaceRoles[1]}`;
      } else {
        tag = userData.workspaceRoles[1];
      }
    } else if (
      userData?.workspaceRoles?.length > 0 &&
      userData.workspaceRoles[0] === Strings.ADM
    ) {
      tag = Strings.ADMIN;
    }

    return tag;
  }, [userData, loggedInUserType]);

  return (
    <TouchableOpacity
      style={[
        globalStyles.alignItemsCenter,
        globalStyles.alignSelfCenter,
        globalStyles.shadowGrey90EffectY2,
        { borderRadius: IMAGE_DIMENTION / 2 },
        { height: IMAGE_DIMENTION, width: IMAGE_DIMENTION },
      ]}
      onPress={onPress}
      disabled={hideCameraIcon}
    >
      {isEmpty(profilePicUrl) ? (
        // @ts-ignore
        <SVGS.EmptyAvatar width={IMAGE_DIMENTION} height={IMAGE_DIMENTION} />
      ) : (
        <Image
          source={{ uri: profilePicUrl }}
          style={[
            { borderRadius: IMAGE_DIMENTION / 2 },
            {
              width: IMAGE_DIMENTION,
              height: IMAGE_DIMENTION,
            },
          ]}
          resizeMode="contain"
        />
      )}
      {profilePicTag && showPicTag && (
        <Tag
          backgroundColor={colors['lightTheme'].grannyApple}
          textColor={colors['lightTheme'].oxley}
          text={profilePicTag}
          variant="small"
          containerStyle={[
            globalStyles.posAbsolute,
            globalStyles.posBottom10,
            globalStyles.posLeft0,
            globalStyles.borderRd50,
            globalStyles.borderSolid,
            globalStyles.pV2,
            { borderColor: colors['lightTheme'].cosmicLatte },
          ]}
        />
      )}
      {!hideCameraIcon && (
        <View
          style={[
            globalStyles.posAbsolute,
            globalStyles.posBottom10,
            globalStyles.posRight0,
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
      )}
    </TouchableOpacity>
  );
};
