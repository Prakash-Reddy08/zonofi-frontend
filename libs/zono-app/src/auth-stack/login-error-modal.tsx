import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { Ref, forwardRef } from 'react';
import { BlurBackground } from '../common';
import { colors, globalStyles } from '../styles';
import LinearGradient from 'react-native-linear-gradient';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Strings } from '../constants';
import { Divider } from 'react-native-paper';
import React from 'react';

interface LoginErrorModalProps {
  onClose: () => void;
}

export const LoginErrorModal = forwardRef(
  (props: LoginErrorModalProps, ref: Ref<BottomSheetModal>) => {
    const { onClose } = props;
    const snapPoints = React.useMemo(() => ['45%', '70%'], []);

    const Blur = React.useCallback(() => {
      return <BlurBackground />;
    }, []);

    return (
      <BottomSheetModal
        ref={ref}
        index={0}
        snapPoints={snapPoints}
        handleIndicatorStyle={{ height: 0 }}
        backdropComponent={Blur}
      >
        <View>
          <LinearGradient
            colors={[
              colors['lightTheme'].navajoWhite,
              colors['lightTheme'].lemonCurry,
            ]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            angle={136}
            style={[
              styles.gradient,
              globalStyles.alignItemsCenter,
              globalStyles.justifyContentCenter,
              globalStyles.alignSelfCenter,
            ]}
          >
            <Icon name="warning" type="antdesign" size={37} color="white" />
          </LinearGradient>
          <View
            style={[
              globalStyles.flexColAlCenterJcCenter,
              globalStyles.pH30,
              globalStyles.pV20,
            ]}
          >
            <Text
              style={[
                globalStyles.poppinBold20,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {Strings.WARNING}
            </Text>
            <Text
              style={[
                globalStyles.poppinMedium14,
                globalStyles.textAlignCenter,
                { color: colors['lightTheme'].textSecondary },
              ]}
            >
              {Strings.YOU_ARE_NOT_REGISTERED}
            </Text>
          </View>
          <Divider
            style={[
              globalStyles.divider,
              { backgroundColor: colors['lightTheme'].tertiary },
            ]}
          />
          <TouchableOpacity
            onPress={onClose}
            style={[globalStyles.pV20, globalStyles.alignSelfStretch]}
          >
            <Text
              style={[
                globalStyles.poppinBold16,
                globalStyles.textAlignCenter,
                { color: colors['lightTheme'].persianBlue },
              ]}
            >
              {Strings.OKAY}
            </Text>
          </TouchableOpacity>
        </View>
      </BottomSheetModal>
    );
  }
);

const styles = StyleSheet.create({
  gradient: {
    height: 90,
    width: 90,
    borderRadius: 45,
  },
});
