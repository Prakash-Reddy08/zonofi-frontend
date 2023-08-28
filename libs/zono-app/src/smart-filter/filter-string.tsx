import {
  FilterInputs,
  StringInputItem,
  StringInputItemOptions,
  dispatch,
  updateStringInputItems,
} from '@zonofi/seller-rtk-store';
import { colors, globalStyles } from '../styles';
import { Text, TextInput, View } from 'react-native';
import { Strings } from '../constants';

interface FilterStringProps {
  stringInputKey: StringInputItemOptions;
  filterInputs: FilterInputs;
}

export const FilterString: React.FC<FilterStringProps> = ({
  stringInputKey,
  filterInputs,
}) => {
  const stringInputItem = filterInputs.stringInputItem as StringInputItem;
  return (
    <View>
      <Text
        style={[
          globalStyles.poppinRegular12,
          { color: colors['lightTheme'].grey },
        ]}
      >
        {Strings.INTIAL_CHARACTER_INPUT_PROMPT_X.replace('X', stringInputKey)}
      </Text>
      <TextInput
        value={
          stringInputItem[stringInputKey] ? stringInputItem[stringInputKey] : ''
        }
        style={[
          globalStyles.p12,
          globalStyles.mT12,
          globalStyles.poppinMedium14,
          globalStyles.borderRd8,
          {
            elevation: 5, // Android elevation for shadow
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 20,
            backgroundColor: '#fff',
            color: colors['lightTheme'].grey75Opacity,
          },
        ]}
        onChangeText={(text) => {
          dispatch(
            updateStringInputItems({
              key: stringInputKey,
              value: text,
            })
          );
        }}
      />
    </View>
  );
};
