import { Button } from '@zonofi/seller-design-system';
import { StyleSheet, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import CustomerAddressDetails from '../customer-address-details/customer-address-details';
import CustomerBusinessDetails from '../customer-business-details/customer-business-details';
import CustomerCompanyDetails from '../customer-company-details/customer-company-details';
import CustomerRepresentativeDetails from '../customer-representative-details/customer-representative-details';

/* eslint-disable-next-line */
export interface AddCustomerProps {}

export const AddCustomer: React.FC<AddCustomerProps> = () => {
  return (
    <View>
      <KeyboardAwareScrollView>
        <CustomerCompanyDetails />
        <CustomerRepresentativeDetails />
        <CustomerBusinessDetails />
        <CustomerAddressDetails />
        <Button
          variant={'gradient'}
          text={'Add Customer'}
          outerStyle={{ marginVertical: hp(3) }}
        />
      </KeyboardAwareScrollView>
    </View>
  );
};

export default AddCustomer;

const styles = StyleSheet.create({});
