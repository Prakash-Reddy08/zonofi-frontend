import { colors, globalStyles } from '../styles';
import { Text } from './text';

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
