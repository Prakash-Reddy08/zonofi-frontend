import { AvatarSizeVariants, hash } from '@zonofi/zono-money-helpers';
import React, { useState } from 'react';
import { View, Text, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { FAB, Portal } from 'react-native-paper';
import { IconSource } from 'react-native-paper/lib/typescript/components/Icon';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';

/* eslint-disable-next-line */
export interface FabGroupProps {
  actions: Array<{
    icon: IconSource;
    label?: string;
    color?: string;
    labelTextColor?: string;
    accessibilityLabel?: string;
    style?: StyleProp<ViewStyle>;
    labelStyle?: StyleProp<ViewStyle>;
    small?: boolean;
    onPress: () => void;
    testID?: string;
  }>;
  style: StyleProp<ViewStyle>;
  visible?: boolean;
  fabStyle?: StyleProp<ViewStyle>;
}

export const FabGroup: React.FC<FabGroupProps> = ({
  actions,
  style,
  visible = false,
  fabStyle,
}) => {
  const [state, setState] = useState(false);

  const onStateChange = () => {
    setState(!state);
  };

  // const { open } = state;
  return (
    <Portal>
      <FAB.Group
        open={state}
        icon={state ? 'plus' : 'plus'}
        actions={actions}
        onStateChange={onStateChange}
        onPress={() => {
          if (state) {
            // do something if the speed dial is open
          }
        }}
        color={colors.charlestonGrey.color}
        style={style}
        backdropColor={colors.mayaBlue.color}
        visible={visible}
        fabStyle={fabStyle}
      />
    </Portal>
  );
};

const styles = StyleSheet.create({
  avatarContainer: {
    height: hp(7),
    width: hp(7),
    borderRadius: hp(7) / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarContainerSmall: {
    height: hp(2),
    width: hp(2),
    borderRadius: hp(2) / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    ...fontConfig.default.bold,
    color: colors.white.color,
  },
});

export default FabGroup;
