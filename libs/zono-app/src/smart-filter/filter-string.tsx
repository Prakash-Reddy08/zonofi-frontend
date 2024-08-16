import {
  StringInputItemOptions,
  dispatch,
  getFilters,
  updateStringInputItems,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { colors, globalStyles } from '../styles';
import { TextInput, View } from 'react-native';
import { Strings } from '../constants';
import { Text } from '../common';

interface FilterStringProps {
  stringInputKey: StringInputItemOptions;
}

export const FilterString: React.FC<FilterStringProps> = ({
  stringInputKey,
}) => {
  const filterState = useAppSelector(getFilters);
  return (
    <View style={[globalStyles.mT10]}>
      <Text
        style={[
          globalStyles.ttHovesRegular12,
          { color: colors['lightTheme'].grey },
        ]}
      >
        {Strings.INTIAL_CHARACTER_INPUT_PROMPT_X.replace('X', stringInputKey)}
      </Text>
      <TextInput
        value={
          filterState?.stringInputItem?.[stringInputKey]
            ? filterState.stringInputItem[stringInputKey]
            : ''
        }
        style={[
          globalStyles.p12,
          globalStyles.mT12,
          globalStyles.ttHovesMedium14,
          globalStyles.borderRd8,
          globalStyles.mH2,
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
