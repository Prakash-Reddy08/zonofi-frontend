import React from 'react';
import { AnimatedSearchBar, SearchView } from '../common';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import {
  ComOrderDataLine,
  LineData,
  POLines,
  RecentSearchTypes,
  dispatch,
  getSearchKey,
  updateSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { Strings } from '../constants';
import { useGetSearchedData } from '../helpers';
import { ProductEditCard } from '../chat-stack';

interface OrderDetailsSearchViewProps {
  data: ComOrderDataLine[];
  onClose: () => void;
}

export const OrderDetailsSearchView: React.FC<OrderDetailsSearchViewProps> = ({
  data,
  onClose,
}) => {
  const searchTerm = useAppSelector(getSearchKey);

  const initialSearchData = React.useMemo(() => {
    return data?.map((line) => {
      return {
        ...line,
        matchKeys: [line?.skuCode, line?.title],
      };
    });
  }, [data]);

  const { searchedData } = useGetSearchedData(initialSearchData, searchTerm);

  return (
    <React.Fragment>
      <View
        style={[
          { backgroundColor: colors['lightTheme'].white },
          globalStyles.bottomBorderR12,
          globalStyles.pT10,
        ]}
      >
        <AnimatedSearchBar
          onPress={onClose}
          placeholder={Strings.SEARCH_BY_SKU_PRODUCT}
        />
      </View>
      <SearchView<ComOrderDataLine>
        recentSearchType={RecentSearchTypes.LEDGER}
        searchedResponseItems={searchedData}
        searchListElement={(item: ComOrderDataLine, index) => (
          <View
            style={[
              { backgroundColor: colors['lightTheme'].secondary },
              globalStyles.pV2,
              globalStyles.pH8,
              globalStyles.mV2,
              globalStyles.borderRd8,
            ]}
          >
            <ProductEditCard
              data={item}
              isEditable={false}
              showLineDetail={false}
            />
          </View>
        )}
      />
    </React.Fragment>
  );
};
