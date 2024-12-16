import { View, ViewStyle } from 'react-native';
import { Text } from '../../../common';
import { ACTUAL_HEIGHT } from '../../../constants';
import { colors, globalStyles } from '../../../styles';

interface CampaignEmptyViewProps {
  title: string;
  containerStyle?: ViewStyle;
}
export const CampaignEmptyView: React.FC<CampaignEmptyViewProps> = ({
  title,
  containerStyle = {},
}) => {
  return (
    <View
      style={[
        containerStyle,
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
