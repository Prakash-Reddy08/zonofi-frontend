import { Ref, forwardRef } from 'react';
import { BottomSheetModalWrapper } from './bottom-sheet-modal-wrapper';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { Strings } from '../constants';
import { Divider } from 'react-native-paper';

interface WarningModalProps {
  content: { text: string; highlight?: boolean }[];
  isLoading?: boolean;
  primaryButtonOnPress: () => void;
  cancelButtonOnPress: () => void;
  //   onClose: () => void;
}

export const WarningModal = forwardRef(
  (props: WarningModalProps, ref: Ref<BottomSheetModal>) => {
    const { content, isLoading, primaryButtonOnPress, cancelButtonOnPress } =
      props;
    const snapPoints = React.useMemo(() => ['45%', '70%'], []);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={snapPoints}
        handleIndicatorStyle={{ height: 0 }}
      >
        <View
          style={[
            globalStyles.flex1,
            globalStyles.pV24,
            globalStyles.borderRd16,
            { backgroundColor: colors['lightTheme'].secondary },
          ]}
        >
          <View
            style={[globalStyles.flexColAlCenterJcCenter, globalStyles.pH24]}
          >
            <LinearGradient
              colors={[
                colors['lightTheme'].mellowApricot,
                colors['lightTheme'].jasperOrange,
              ]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              angle={136}
              style={[
                styles.gradient,
                globalStyles.alignItemsCenter,
                globalStyles.justifyContentCenter,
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
                  { color: colors['lightTheme'].grey },
                ]}
              >
                {content.map((val) => {
                  if (val.highlight) {
                    return (
                      <Text
                        style={[
                          {
                            color: colors['lightTheme'].black,
                          },
                        ]}
                      >
                        {` ${val.text} `}
                      </Text>
                    );
                  } else {
                    return val.text;
                  }
                })}
              </Text>
            </View>
          </View>
          <Divider style={[globalStyles.divider]} />
          <View style={[globalStyles.flexRowAlCenter]}>
            <TouchableOpacity
              onPress={cancelButtonOnPress}
              style={[globalStyles.flex1, globalStyles.pV20]}
              disabled={isLoading}
            >
              <Text
                style={[
                  globalStyles.poppinBold16,
                  globalStyles.textAlignCenter,
                  { color: colors['lightTheme'].textSecondary },
                ]}
              >
                Cancel
              </Text>
            </TouchableOpacity>
            <Divider style={[globalStyles.verticalDivider]} />
            <TouchableOpacity
              onPress={primaryButtonOnPress}
              style={[globalStyles.flex1, globalStyles.pV20]}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator
                  size={'small'}
                  color={colors['lightTheme'].red}
                />
              ) : (
                <Text
                  style={[
                    globalStyles.poppinBold16,
                    globalStyles.textAlignCenter,
                    {
                      color: colors['lightTheme'].red,
                    },
                  ]}
                >
                  {'Delete'}
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </BottomSheetModalWrapper>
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
