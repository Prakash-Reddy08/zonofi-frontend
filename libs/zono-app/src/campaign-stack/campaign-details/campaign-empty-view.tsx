import { ReactElement } from 'react';
import { View } from 'react-native';
import { Text } from '../../common';
import { colors, globalStyles } from '../../styles';
import { ACTUAL_HEIGHT } from '../../constants';

interface CampaignEmptyViewProps {
  icon: ReactElement;
  title: string;
  textTop?: number;
}
export const CampaignEmptyView: React.FC<CampaignEmptyViewProps> = ({
  icon,
  title,
  textTop = 0,
}) => {
  return (
    <View
      style={[globalStyles.alCentJcCenter, { minHeight: ACTUAL_HEIGHT / 1.6 }]}
    >
      {icon}
      <Text
        style={[
          globalStyles.ttHovesMedium16,
          { color: colors['lightTheme'].black, marginTop: textTop },
        ]}
      >
        {title}
      </Text>
    </View>
  );
};
