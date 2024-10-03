import { FC } from 'react';
import { View } from 'react-native';
import { Text } from '../../common';
import { colors, globalStyles } from '../../styles';
import { DocumentAction, DocumentActionsView } from './document-actions-view';
import { Strings } from '../../constants';

interface ParsedDataViewProps {
  parsedData: { label: string; value: string }[];
  docActions: DocumentAction[];
}

export const ParsedDataView: FC<ParsedDataViewProps> = ({
  parsedData,
  docActions,
}) => {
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
        {parsedData.map((item, index) => (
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
        ))}

        {parsedData?.length > 0 && (
          <DocumentActionsView docActions={docActions} />
        )}
      </View>
    </View>
  );
};
