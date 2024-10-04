import { FC } from 'react';
import { View } from 'react-native';
import { Text } from '../../common';
import { colors, globalStyles } from '../../styles';
import { DocumentAction, DocumentActionsView } from './document-actions-view';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../../constants';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';

interface ParsedDataViewProps {
  parsedData: { label: string; value: string }[];
  docActions: DocumentAction[];
  loading?: boolean;
}

export const ParsedDataView: FC<ParsedDataViewProps> = ({
  parsedData,
  docActions,
  loading = false,
}) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);

  return (
    <View>
      <Text
        style={[
          globalStyles.ttHovesDemiBold10,
          globalStyles.letterSpaceOneAndtwoTenth,
          globalStyles.mT24,
          globalStyles.mB12,
          { color: colors['lightTheme'].secondaryBlack },
        ]}
      >
        {Strings.PARSED_DATA_FROM_IMAGE}
      </Text>

      <View
        style={[
          globalStyles.p16,
          globalStyles.borderRd12,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        {parsedData.map((item, index) => {
          if (loading) {
            return (
              <ShimmerView
                height={ACTUAL_HEIGHT * 0.025}
                width={ACTUAL_WIDTH * 0.6}
                visible={false}
                shimmerStyle={[globalStyles.mB20, globalStyles.borderRd8]}
              />
            );
          } else {
            return (
              <View key={index}>
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    { color: colors['lightTheme'].textSecondary },
                  ]}
                >
                  {item.label}
                </Text>
                <Text
                  style={[
                    globalStyles.ttHovesMedium16,
                    globalStyles.mB16,
                    { color: colors['lightTheme'].secondaryBlack },
                  ]}
                >
                  {item.label === Strings.AMOUNT_RECEIVED && Strings.RUPEE_SIGN}
                  {''}
                  {item.value}
                </Text>
              </View>
            );
          }
        })}

        {parsedData?.length > 0 && (
          <DocumentActionsView docActions={docActions} />
        )}
      </View>
    </View>
  );
};
