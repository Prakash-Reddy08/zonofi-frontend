import { View, Text, TouchableOpacity } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import { DatePickerModal } from 'react-native-paper-dates';

interface AnimatedDatePickerProps {
  title: string;
  dateValue: string;
  onDatePress: () => void;
  visible: boolean;
  date: Date | undefined;
  onDismissSingle: () => void;
  onConfirmSingle: (params: any) => void;
}

export const AnimatedDatePicker: React.FC<AnimatedDatePickerProps> = ({
  title,
  dateValue,
  onDatePress,
  date,
  onDismissSingle,
  onConfirmSingle,
  visible,
}) => {
  return (
    <>
      <View>
        <Text
          style={[
            globalStyles.ttHovesMedium12,
            { color: colors['lightTheme'].textSecondary },
          ]}
        >
          {title}
        </Text>

        <TouchableOpacity
          activeOpacity={0.7}
          style={[
            globalStyles.flexRowAlCenterJcSpaceBetn,
            globalStyles.pV16,
            globalStyles.pH12,
            globalStyles.borderRd8,
            globalStyles.borderWidth1,
            { borderColor: colors['lightTheme'].textSecondary },
            globalStyles.mB24,
          ]}
          onPress={onDatePress}
        >
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              { color: colors['lightTheme'].secondaryBlack },
            ]}
          >
            {dateValue}
          </Text>
          <SVGS.CalendarIcon />
        </TouchableOpacity>
      </View>

      <DatePickerModal
        locale="en"
        mode="single"
        visible={visible}
        onDismiss={onDismissSingle}
        date={date}
        onConfirm={onConfirmSingle}
        saveLabel="apply"
      />
    </>
  );
};
