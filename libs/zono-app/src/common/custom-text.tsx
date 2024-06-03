import { Text } from 'react-native';
import { colors, globalStyles } from '../styles';

export const CustomText = ({ titleText, valueText }) => {
  return (
    <>
      <Text
        style={[
          globalStyles.ttHovesMedium12,
          { color: colors['lightTheme'].textSecondary },
        ]}
      >
        {titleText}
      </Text>
      <Text
        style={[
          globalStyles.ttHovesMedium16,
          globalStyles.mB24,
          { color: colors['lightTheme'].secondaryTextBlack },
        ]}
      >
        {valueText}
      </Text>
    </>
  );
};