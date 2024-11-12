import { getBackgroundColor } from '@zonofi/chats-common';
import {
  AddProductCategory,
  colors,
  globalStyles,
  Tag,
  Text,
} from '@zonofi/zono-app';
import { ScrollView, TouchableOpacity, View } from 'react-native';

interface MultiItemInputProps {
  inputs?: AddProductCategory[];
  onPress: () => void;
}

const defaultInputs = [
  'Masala',
  'Mirchi',
  'Oil',
  'Chickan Masala',
  'Transport',
  'hi',
  'do you',
  'no',
  'afa',
  'adfalfafafd',
  'afdafa',
  'afdafff',
];

export const MultiItemInput: React.FC<MultiItemInputProps> = ({
  inputs = [],
  onPress,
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
        {inputs.length ? (
          inputs.map((item) => {
            const categoryName =
              item?.categoryHeirarchy?.split('-')?.at(-1) || '';
            const bg = getBackgroundColor(categoryName);
            return (
              <Tag
                text={categoryName}
                textColor="#00000099"
                backgroundColor={bg}
              />
            );
          })
        ) : (
          <Text
            style={[
              globalStyles.ttHovesRegular14,
              {
                color: colors['lightTheme'].textSecondary,
              },
            ]}
          >
            Category
          </Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
};
