import React from 'react';
import { AnimatedSearchBar, SearchView } from '../common';
import {
  CustomerAssignedDetail,
  RecentSearchTypes,
  getSearchKey,
  getUserData,
  useAppSelector,
  useGetLoggedInUserType,
  useLazyGetAllAssignedCustomersQuery,
  useLazyGetCustomerListQuery,
} from '@zonofi/seller-rtk-store';
import { CustomerCard } from './customer-card';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { InviteUserType } from '../types';

interface OrdersSearchViewProps {
  onClose: () => void;
  onCheckInModalPress: () => void;
  navigationScreen?: string;
}

export const CustomersSearchView: React.FC<OrdersSearchViewProps> = ({
  onClose,
  onCheckInModalPress,
  navigationScreen,
}) => {
  const searchTerm = useAppSelector(getSearchKey);
  const { workspaceId, inviteId } = useAppSelector(getUserData);
  const loggedInUserType = useGetLoggedInUserType();
  const isSales = loggedInUserType === InviteUserType.SALES_LOWER;

  const [fetch, response] = useLazyGetAllAssignedCustomersQuery();
  const [fetchCustomers, fetchCustomersResponse] =
    useLazyGetCustomerListQuery();

  const onOpenCheckInModal = () => {
    onClose?.();
    onOpenCheckInModal?.();
  };

  React.useEffect(() => {
    if (searchTerm.length > 2) {
      if (isSales) {
        fetch({
          workspaceId: workspaceId,
          teamMemberId: inviteId,
          searchKey: searchTerm,
        });
      } else {
        fetchCustomers({
          workspaceId: workspaceId,
          searchKey: searchTerm,
        });
      }
    }
  }, [workspaceId, inviteId, searchTerm]);

  return (
    <React.Fragment>
      <View
        style={[
          { backgroundColor: colors['lightTheme'].header },
          globalStyles.bottomBorderR12,
          globalStyles.pT10,
        ]}
      >
        <AnimatedSearchBar
          onPress={onClose}
          placeholder={Strings.SEARCH}
          recentSearchType={RecentSearchTypes.CUTOMERS}
        />
      </View>
      <SearchView<CustomerAssignedDetail>
        recentSearchType={RecentSearchTypes.CUTOMERS}
        //@ts-ignore
        searchedResponseItems={
          isSales ? response.data?.data : fetchCustomersResponse.data?.customers
        }
        isLoading={response.isLoading || fetchCustomersResponse.isLoading}
        recordsFound={
          isSales
            ? response?.data?.data?.length
            : fetchCustomersResponse.data?.customers?.length
        }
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
              navigationScreen={navigationScreen}
            />
          </View>
        )}
      />
    </React.Fragment>
  );
};
