import { VendorStackNavProps } from '../../../navigation/stack-param-list';
import React, { useRef } from 'react';
import { LinearBackgroundWrapper } from '@zonofi/design-system';
import { ScrollView } from 'react-native-gesture-handler';
import {
  PaymentErrorBottomSheetModal,
  UpiOptions,
} from '@zonofi/payment-stack';
import { PaymentErrorBottomSheetModalRef } from '@zonofi/helpers';

export const UpiOptionsScreen: React.FC<
  VendorStackNavProps<'UpiOptionsScreen'>
> = ({ navigation }) => {
  const bottomSheetModalRef = useRef<PaymentErrorBottomSheetModalRef>(null);

  React.useEffect(() => {
    bottomSheetModalRef.current?.showBottomSheetModal();
  }, []);

  return (
    <LinearBackgroundWrapper headerShown={true}>
      <ScrollView>
        <UpiOptions />
      </ScrollView>
      <PaymentErrorBottomSheetModal
        ref={bottomSheetModalRef}
        onChangeMethodPress={() => {}}
        onTryAgainPress={() => {}}
        snapPoints={['1%','50%']}
      />
    </LinearBackgroundWrapper>
  );
};
