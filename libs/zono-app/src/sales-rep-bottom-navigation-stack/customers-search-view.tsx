import React from 'react';
import { AnimatedSearchBar, SearchView } from '../common';
import {
  CustomerAssignedDetail,
  RecentSearchTypes,
  getSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { CustomerCard } from './customer-card';
import { useGetSearchedData } from '../helpers';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';

interface OrdersSearchViewProps {
  data: CustomerAssignedDetail[];
  onClose: () => void;
  onCheckInModalPress: () => void;
}

export const CustomersSearchView: React.FC<OrdersSearchViewProps> = ({
  data,
  onClose,
  onCheckInModalPress,
}) => {
  const searchTerm = useAppSelector(getSearchKey);

  const initialSearchData = React.useMemo(() => {
    return data?.map((customer) => {
      return {
        ...customer,
        matchKeys: [customer?.name],
      };
    });
  }, [data]);

  const { searchedData } = useGetSearchedData(initialSearchData, searchTerm);
  console.log('searched Data => ', searchedData, initialSearchData);
  const onOpenCheckInModal = () => {
    onClose?.();
    onOpenCheckInModal?.();
  };
  return (
    <React.Fragment>
      <View
        style={[
          { backgroundColor: 'transparent' },
          globalStyles.bottomBorderR12,
          globalStyles.pT10,
        ]}
      >
        <AnimatedSearchBar onPress={onClose} placeholder={Strings.SEARCH} />
      </View>
      <SearchView<CustomerAssignedDetail>
        recentSearchType={RecentSearchTypes.CUTOMERS}
        searchedResponseItems={searchedData}
        searchListElement={(item: CustomerAssignedDetail, index) => (
          <View
            style={[
              { backgroundColor: colors['lightTheme'].secondary },
              globalStyles.pV2,
              globalStyles.pH8,
              globalStyles.mV2,
              globalStyles.borderRd8,
            ]}
          >
            <CustomerCard
              data={item}
              onOpenCheckInModal={onOpenCheckInModal}
              onPressHandle={onClose}
              containerStyle={[globalStyles.pV12]}
            />
          </View>
        )}
      />
    </React.Fragment>
  );
};
