import { View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { GradientButton, Text } from '../../common';
import { Strings } from '../../constants';

interface CheckInErrorViewProps {
  closeModal: () => void;
  error: any;
}

export const CheckInErroView: React.FC<CheckInErrorViewProps> = ({
  closeModal,
  error,
}) => {
  const defaultErrorMessage =
    "Uh Oh, Checkin didn't happen. There seems to be an issue at our end.";
  const duplicateCheckinMessage = 'Duplicate Check-in!';
  return (
    <View style={[globalStyles.flexColAlCenterJcCenter, globalStyles.flex1]}>
      {error?.data?.message?.message !== Strings.DUPLICATE_CHECKIN && (
        <Text style={[{ fontSize: 60 }, globalStyles.mB8, globalStyles.mT30]}>
          😔
        </Text>
      )}
      <Text
        style={[
          globalStyles.ttHovesMedium18,
          globalStyles.flexWrap,
          globalStyles.pH20,
          globalStyles.textAlignCenter,
          {
            color: colors['lightTheme'].textPrimaryGrey,
          },
        ]}
      >
        {error?.data?.message?.message === Strings.DUPLICATE_CHECKIN
          ? duplicateCheckinMessage
          : defaultErrorMessage}
      </Text>

      <GradientButton
        onPress={closeModal}
        containerStyle={[
          globalStyles.alignItemsCenter,
          globalStyles.borderRd6,
          globalStyles.pV16,
          globalStyles.mH16,
          globalStyles.mT30,
        ]}
        gradientColor={[colors['lightTheme'].black, colors['lightTheme'].black]}
        text="Done"
      />
    </View>
  );
};
