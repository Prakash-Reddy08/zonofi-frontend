import { colors, globalStyles } from '../../../styles';
import { Avatar } from '../../../common';
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { SVGS } from '../../../assets';

interface AvatarWithStatusProps {
  id: string;
  title: string;
  isActive: boolean;
}

export const AvatarWithStatus: React.FC<AvatarWithStatusProps> = ({
  id,
  title,
  isActive,
}) => {
  return (
    <View>
      <Avatar profileUrl="" id={id} title={title} />
      {!isActive && (
        <View
          style={[
            globalStyles.flexColAlCenterJcCenter,
            globalStyles.p4,
            globalStyles.posAbsolute,
            globalStyles.borderRd100,
            styles.lock,
          ]}
        >
          <SVGS.LockIcon />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  lock: {
    backgroundColor: colors['lightTheme'].peachyBlush,
    right: 6,
    bottom: -6,
    borderWidth: 1,
    borderColor: colors['lightTheme'].white,
  },
});
