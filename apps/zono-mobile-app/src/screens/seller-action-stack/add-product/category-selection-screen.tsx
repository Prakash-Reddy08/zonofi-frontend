import {
  ACTUAL_WIDTH,
  colors,
  globalStyles,
  TopHeader,
} from '@zonofi/zono-app';
import { View } from 'react-native';
import { MultilevelCheckboxItem } from './multilevel-checkbox';

export const CategorySelectionScreen = () => {
  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.mB12,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={'Category-Selection'}
        headerTextWidth={ACTUAL_WIDTH * 0.8}
        containerStyles={[globalStyles.borderSolidBottomWidth1]}
      />
      <MultilevelCheckboxItem category={[]} />
    </View>
  );
};
