import { colors, globalStyles, Text } from '@zonofi/zono-app';
import { ScrollView, TouchableOpacity } from 'react-native';

interface SelectInputProps {
  onPress: () => void;
  isEmpty: boolean;
  placeholderText: string;
  children?: React.ReactNode;
}

export const SelectInput: React.FC<SelectInputProps> = ({
  onPress,
  isEmpty = true,
  placeholderText,
  children,
}) => {
  return (
    <ScrollView
      //   horizontal
      style={[
        globalStyles.borderWidth1,
        globalStyles.borderRd12,
        globalStyles.p16,
        {
          borderColor: colors['lightTheme'].textSecondary,
        },
      ]}
    >
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onPress}
        style={[
          globalStyles.gap12,
          globalStyles.flexWrap,
          globalStyles.flexRow,
        ]}
      >
        {isEmpty ? (
          <Text
            style={[
              globalStyles.ttHovesRegular14,
              {
                color: colors['lightTheme'].textSecondary,
              },
            ]}
          >
            {placeholderText}
          </Text>
        ) : (
          children
        )}
      </TouchableOpacity>
    </ScrollView>
  );
};
