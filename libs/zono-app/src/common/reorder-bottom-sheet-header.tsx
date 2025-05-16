import { TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { AnimatedSearchBar } from './animated-search-bar';
import {
  dispatch,
  getReOrderProductsList,
  updateReOrderProductList,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { Text } from './text';

interface ReorderHeaderProps {
  handleCloseModalPress: () => void;
}

export const ReorderHeader: React.FC<ReorderHeaderProps> = ({
  handleCloseModalPress,
}) => {
  const products = useAppSelector(getReOrderProductsList);

  const totalProductsCount = products?.length;

  const selectedProducts = () => {
    dispatch(
      updateReOrderProductList(products?.map((i) => ({ ...i, selected: true })))
    );
  };

  return (
    <View
      style={[
        globalStyles.flexColumn,
        globalStyles.p20,
        globalStyles.pT10,
        globalStyles.pB0,
      ]}
    >
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
        <TouchableOpacity onPress={handleCloseModalPress}>
          <Text
            style={[
              globalStyles.ttHovesDemiBold14,
              { color: colors['lightTheme'].brandiesBlue },
            ]}
          >
            {Strings.CLOSE}
          </Text>
        </TouchableOpacity>

        <Text
          style={[
            globalStyles.ttHovesDemiBold18,
            {
              color: colors['lightTheme'].textPrimary,
            },
            globalStyles.mL22,
          ]}
        >
          {Strings.REORDER}
        </Text>
        <TouchableOpacity
          onPress={() => {
            selectedProducts();
          }}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold14,
              { color: colors['lightTheme'].brandiesBlue },
            ]}
          >
            {Strings.SELECT_ALL}
          </Text>
        </TouchableOpacity>
      </View>
      <AnimatedSearchBar
        onPress={() => null}
        showSearchIcon={true}
        hideCancel={true}
        placeholder={Strings.SEARCH_FROM_SKU.replace(
          'X',
          totalProductsCount?.toString()
        )}
        placeHolderStyle={[
          globalStyles.height47,
          globalStyles.pV0,
          globalStyles.ttHovesMedium15,
        ]}
      />
    </View>
  );
};
