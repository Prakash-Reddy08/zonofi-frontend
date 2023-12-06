import React from 'react';
import { AnimatedSearchBar, SearchView } from '../common';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import {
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

interface OrderDetailsSearchViewProps {
  variant: 'order' | 'po';
  data: LineData[] | POLines[];
  renderSearchItem: (item: LineData | POLines, index?: number) => JSX.Element;
  onClose: () => void;
}

export const OrderDetailsSearchView: React.FC<OrderDetailsSearchViewProps> = ({
  variant,
  data,
  renderSearchItem,
  onClose,
}) => {
  const searchTerm = useAppSelector(getSearchKey);

  const initialSearchData = React.useMemo(() => {
    if (variant === 'order') {
      return data?.map((line) => {
        return {
          ...line,
          matchKeys: [
            line?.productVariant?.sku,
            line?.productVariant?.translations[0]?.name,
          ],
        };
      });
    } else {
      return data?.map((line) => {
        return {
          ...line,
          matchKeys: [
            line?.productVariant?.sku,
            line?.productVariant?.translations[0]?.name,
            line?.refOrderNumberL,
            line?.erpOrderNumber,
          ],
        };
      });
    }
  }, [data]);

  const { searchedData } = useGetSearchedData(initialSearchData, searchTerm);

  return (
    <React.Fragment>
      <View
        style={[
          { backgroundColor: colors['lightTheme'].primary },
          globalStyles.bottomBorderR12,
          globalStyles.pT10,
        ]}
      >
        <AnimatedSearchBar
          onPress={onClose}
          placeholder={Strings.SEARCH_BY_PO_SKU_PRODUCT}
        />
      </View>
      <SearchView<LineData | POLines>
        recentSearchType={RecentSearchTypes.LEDGER}
        searchedResponseItems={searchedData}
        searchListElement={(item: LineData | POLines, index) => (
          <View
            style={[
              { backgroundColor: colors['lightTheme'].secondary },
              globalStyles.pV2,
              globalStyles.pH8,
              globalStyles.mV2,
              globalStyles.borderRd8,
            ]}
          >
            {renderSearchItem(item, index)}
          </View>
        )}
      />
    </React.Fragment>
  );
};
