import { View } from 'react-native';
import { Text } from '../../../common';
import { ACTUAL_HEIGHT } from '../../../constants';
import { colors, globalStyles } from '../../../styles';

interface CampaignEmptyViewProps {
  title: string;
}
export const CampaignEmptyView: React.FC<CampaignEmptyViewProps> = ({
  title,
}) => {
  return (
    <View
      style={[
        globalStyles.mH16,
        globalStyles.borderRd12,
        globalStyles.alCentJcCenter,
        {
          backgroundColor: colors['lightTheme'].white,
          height: ACTUAL_HEIGHT * 0.75,
          elevation: 2,
        },
      ]}
    >
      <View style={[globalStyles.p16]}>
        <Text
          style={[
            globalStyles.ttHovesMedium14,
            { color: colors['lightTheme'].black },
          ]}
        >
          {title}
        </Text>
      </View>
    </View>
  );
};
