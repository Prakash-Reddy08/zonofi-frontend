import React from 'react';
import { AnimatedSearchBar, SearchView } from '../common';
import {
  CustomerAssignedDetail,
  RecentSearchTypes,
  getSearchKey,
  getUserData,
  useAppSelector,
  useLazyGetAllAssignedCustomersQuery,
} from '@zonofi/seller-rtk-store';
import { CustomerCard } from './customer-card';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';

interface OrdersSearchViewProps {
  onClose: () => void;
  onCheckInModalPress: () => void;
}

export const CustomersSearchView: React.FC<OrdersSearchViewProps> = ({
  onClose,
  onCheckInModalPress,
}) => {
  const searchTerm = useAppSelector(getSearchKey);
  const { workspaceId, inviteId } = useAppSelector(getUserData);
  const [fetch, response] = useLazyGetAllAssignedCustomersQuery();
  const onOpenCheckInModal = () => {
    onClose?.();
    onOpenCheckInModal?.();
  };

  React.useEffect(() => {
    if (searchTerm.length > 2) {
      fetch({
        workspaceId: workspaceId,
        teamMemberId: inviteId,
        searchKey: searchTerm,
      });
    }
  }, [workspaceId, inviteId, searchTerm]);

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
        searchedResponseItems={response.data?.data}
        isLoading={response.isLoading}
        recordsFound={response?.data?.data?.length}
        searchListElement={(item: CustomerAssignedDetail, index) => (
          <View
            key={index}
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
