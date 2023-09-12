import { BlurView } from '@react-native-community/blur';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-easy-icon';

interface CheckoutModalProps {
  isVisible: boolean;
  header: string;
  subTexts: { text: string; highlight: boolean }[];
  variant?: 'success' | 'delete';
  primaryButtonOnPress?: () => void;
  cancelButtonOnPress?: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isVisible,
  header,
  subTexts,
  variant = 'success',
  cancelButtonOnPress,
  primaryButtonOnPress,
}) => {
  const successColors = [
    colors['lightTheme'].jordyBlue,
    colors['lightTheme'].cyanAzure,
  ];
  const warningColors = [
    colors['lightTheme'].mellowApricot,
    colors['lightTheme'].jasperOrange,
  ];
  return (
    <Modal transparent={true} animationType="fade" visible={isVisible}>
      <BlurView
        style={[
          globalStyles.flex1,
          globalStyles.justifyContentCenter,
          globalStyles.alignItemsCenter,
        ]}
        blurAmount={10}
        blurType="light"
        reducedTransparencyFallbackColor="white"
      >
        <View
          style={[
            globalStyles.flexColAlCenterJcCenter,
            globalStyles.mH12,
            globalStyles.p24,
            globalStyles.borderRd16,
            { backgroundColor: colors['lightTheme'].secondary },
          ]}
        >
          <LinearGradient
            colors={variant === 'success' ? successColors : warningColors}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            angle={136}
            style={[
              styles.gradient,
              globalStyles.alignItemsCenter,
              globalStyles.justifyContentCenter,
            ]}
          >
            {variant === 'success' ? (
              <Icon name="info" type="feather" size={37} color="white" />
            ) : (
              <Icon name="warning" type="antdesign" size={37} color="white" />
            )}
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
              {header}
            </Text>
            <Text
              style={[
                globalStyles.poppinMedium14,
                { color: colors['lightTheme'].grey },
              ]}
            >
              {subTexts.map((val) => {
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
          <View style={[globalStyles.flexRowAlCenterJcCenter]}>
            <TouchableOpacity
              onPress={cancelButtonOnPress}
              style={[
                globalStyles.pV12,
                globalStyles.borderSolid,
                globalStyles.flex1,
                globalStyles.alignItemsCenter,
                globalStyles.borderRd8,
                { borderColor: colors['lightTheme'].crayolaBlue },
              ]}
            >
              <Text
                style={[
                  globalStyles.poppinBold16,
                  { color: colors['lightTheme'].crayolaBlue },
                ]}
              >
                Cancel
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={primaryButtonOnPress}
              style={[
                globalStyles.pV13,
                globalStyles.flex1,
                globalStyles.alignItemsCenter,
                globalStyles.mL12,
                globalStyles.borderRd8,
                {
                  backgroundColor:
                    variant === 'success'
                      ? colors['lightTheme'].crayolaBlue
                      : colors['lightTheme'].red,
                },
              ]}
            >
              <Text
                style={[
                  globalStyles.poppinBold16,
                  { color: colors['lightTheme'].textTertiary },
                ]}
              >
                {variant === 'success' ? 'Check Out' : 'Delete'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </BlurView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  gradient: {
    height: 90,
    width: 90,
    borderRadius: 45,
  },
});
