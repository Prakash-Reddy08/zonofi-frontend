import { Text } from '../../../../common';
import { colors, globalStyles } from '../../../../styles';

interface HeaderProps {
  title: string;
}

export const Header: React.FC<HeaderProps> = ({ title }) => {
  return (
    <Text
      style={[
        globalStyles.ttHovesDemiBold10,
        {
          color: colors['lightTheme'].primaryTextBlack,
        },
      ]}
    >
      {title}
    </Text>
  );
};
