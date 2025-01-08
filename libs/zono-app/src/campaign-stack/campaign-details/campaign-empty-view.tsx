import { View, ViewStyle } from 'react-native';
import { Text } from '../../common';
import { ACTUAL_HEIGHT } from '../../constants';
import { colors, globalStyles } from '../../styles';

interface CampaignEmptyViewProps {
  title: string;
  containerStyle?: ViewStyle;
  emptyViewHeight?: number;
  needBottomRadius?: boolean;
  needTopRadius?: boolean;
}
export const CampaignEmptyView: React.FC<CampaignEmptyViewProps> = ({
  title,
  containerStyle = {},
  emptyViewHeight = ACTUAL_HEIGHT * 0.7,
  needBottomRadius = true,
  needTopRadius = true,
}) => {
  return (
    <View
      style={[
        containerStyle,
        needBottomRadius && globalStyles.borderRdBottom12,
        needTopRadius && globalStyles.borderRdTop12,
        globalStyles.alCentJcCenter,
        {
          backgroundColor: colors['lightTheme'].white,
          height: emptyViewHeight,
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
