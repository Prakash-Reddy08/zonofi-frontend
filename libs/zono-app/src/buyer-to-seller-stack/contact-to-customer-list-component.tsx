import { SectionList } from 'react-native';
import {
  AllContactsData,
  OrganizedContactsData,
  dispatch,
  updatedCustomerIds,
} from '@zonofi/seller-rtk-store';
import { Text } from '../common';
import { colors, globalStyles } from '../styles';
import { CustomerItemView } from './customer-item-view';

interface ContactToCustomerListComponent {
  AllContactsToCustomerData: OrganizedContactsData[];
}

export const ContactToCustomerListComponent: React.FC<
  ContactToCustomerListComponent
> = ({ AllContactsToCustomerData = [] }) => {
  const onCustomerPress = (id: string) => {
    dispatch(updatedCustomerIds(id));
  };

  return (
    <SectionList
      sections={AllContactsToCustomerData}
      keyExtractor={(item) => item.id.toString()}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingTop: 10, paddingBottom: 20 }}
      renderSectionHeader={({ section: { title } }) => (
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            globalStyles.mL16,
            globalStyles.mT12,
            globalStyles.mB8,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >
          {title}
        </Text>
      )}
      renderItem={({
        item,
        index,
        section,
      }: {
        item: AllContactsData;
        index: number;
        section: OrganizedContactsData;
      }) => {
        const sectionLength = section.data.length;
        return (
          <CustomerItemView
            item={item}
            index={index}
            datalength={sectionLength}
            onCustomerPress={onCustomerPress}
          />
        );
      }}
    />
  );
};
