import { FC } from 'react';
import { View } from 'react-native';
import { Text } from '../../common';
import { colors, globalStyles } from '../../styles';
import { DocumentAction, DocumentActionsView } from './document-actions-view';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import moment from 'moment';
import { formatToIndianCurrency } from '../../helpers';
import { Strings } from '../../locales';
interface ParsedDataViewProps {
  parsedData: { label: string; value: string }[];
  docActions: DocumentAction[];
  loading?: boolean;
  parsedSuccess?: boolean;
  needTopSpace?: boolean;
}

export const ParsedDataView: FC<ParsedDataViewProps> = ({
  parsedData,
  docActions,
  loading = false,
  parsedSuccess = false,
  needTopSpace = true,
}) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);

  return (
    <View style={[globalStyles.flex1]}>
      <Text
        style={[
          globalStyles.ttHovesDemiBold10,
          globalStyles.letterSpaceOneAndtwoTenth,
          needTopSpace && globalStyles.mT24,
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
        {loading
          ? Array(6)
              .fill(0)
              .map((_, index) => (
                <ShimmerView
                  key={index}
                  height={ACTUAL_HEIGHT * 0.03}
                  width={ACTUAL_WIDTH * 0.6}
                  visible={false}
                  shimmerStyle={[
                    index !== 5 && globalStyles.mB20,
                    globalStyles.borderRd8,
                  ]}
                />
              ))
          : parsedSuccess &&
            parsedData.map((item, index) => (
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
                    !loading && globalStyles.mB16,
                    { color: colors['lightTheme'].secondaryBlack },
                  ]}
                >
                  {item.label === Strings.AMOUNT_PAID
                    ? `${Strings.RUPEE_SIGN} ${formatToIndianCurrency(
                        item.value
                      )}`
                    : item.label.includes(Strings.DATE) && item.value !== 'N.A.'
                    ? moment(item.value).format('DD/MM/YYYY')
                    : item.value}
                </Text>
              </View>
            ))}

        {!loading && parsedData?.length > 0 && (
          <DocumentActionsView docActions={docActions} />
        )}
      </View>
    </View>
  );
};
