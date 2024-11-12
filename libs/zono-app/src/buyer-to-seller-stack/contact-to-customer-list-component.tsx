import { FlatList } from 'react-native';
import {
  AllContactsData,
  dispatch,
  updatedCustomerIds,
} from '@zonofi/seller-rtk-store';
import { globalStyles } from '../styles';
import { CustomerItemView } from './customer-item-view';

interface ContactToCustomerListComponent {
  AllContactsToCustomerData: AllContactsData[];
}

export const ContactToCustomerListComponent: React.FC<
  ContactToCustomerListComponent
> = ({ AllContactsToCustomerData = [] }) => {
  const onCustomerPress = (id: string) => {
    dispatch(updatedCustomerIds(id));
  };

  return (
    <FlatList
      data={AllContactsToCustomerData}
      renderItem={({ item, index }) => (
        <CustomerItemView
          item={item}
          index={index}
          datalength={AllContactsToCustomerData?.length}
          onCustomerPress={onCustomerPress}
        />
      )}
      keyExtractor={(_, index) => `${index}`}
      contentContainerStyle={[globalStyles.mT10]}
      showsVerticalScrollIndicator={false}
    />
  );
};
