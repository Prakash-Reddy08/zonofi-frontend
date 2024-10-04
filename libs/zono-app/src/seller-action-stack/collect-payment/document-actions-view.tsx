import { FC } from 'react';
import { TextStyle, TouchableOpacity, View, ViewStyle } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { Text } from '../../common';

export interface DocumentAction {
  icon: JSX.Element;
  label: string;
  onPress: () => void;
  style?: ViewStyle[];
  textStyle?: TextStyle[];
}

interface DocumentActionsViewProps {
  docActions: DocumentAction[];
}

export const DocumentActionsView: FC<DocumentActionsViewProps> = ({
  docActions,
}) => {
  return (
    <View>
      {docActions.map((item, index) => (
        <TouchableOpacity
          key={index}
          activeOpacity={0.7}
          style={[globalStyles.flexRowAlCenter, ...item.style]}
          onPress={item.onPress}
        >
          {item.icon}
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              ...item.textStyle,
              { color: colors['lightTheme'].brandiesBlue },
            ]}
          >
            {item.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};
