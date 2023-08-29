import { StyleSheet, Text, View } from 'react-native';
import CountDown from 'react-native-countdown-component';
import { colors, globalStyles } from '../styles';

/* eslint-disable-next-line */
export interface OtpLockMessageProps {
  error: string;
  onFinish: () => void;
  timeLeft?: number;
  uom?: string;
}

export const OtpLockMessage: React.FC<OtpLockMessageProps> = ({
  error,
  onFinish,
  timeLeft = 0,
  uom = 'minutes',
}) => {
  const index = error.indexOf(timeLeft.toString());
  const reqTime = uom === 'minutes' ? timeLeft * 60 : timeLeft;
  return (
    <View style={{ flexDirection: 'row' }}>
      <Text style={[globalStyles.poppinRegular14]}>
        {error.slice(0, index)}
        <CountDown
          until={reqTime}
          digitStyle={styles.digit}
          digitTxtStyle={[
            globalStyles.poppinRegular14,
            { color: colors['lightTheme'].darkRed },
          ]}
          onFinish={onFinish}
          separatorStyle={[{ color: colors['lightTheme'].darkRed }]}
          timeToShow={['M', 'S']}
          showSeparator
          timeLabels={{ m: '', s: '' }}
        />
        {`${uom}.`}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  digit: {
    backgroundColor: 'transparent',
    width: 'auto',
    height: 16,
  },
});
