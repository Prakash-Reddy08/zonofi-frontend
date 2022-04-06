import { LinearBackgroundWrapper } from '@zonofi/design-system';
import { AddVendorScreenForm } from '@zonofi/vendor-stack';
import React from 'react';
import { ScrollView } from 'react-native';

// eslint-disable-next-line @typescript-eslint/no-empty-interface
interface AddVendorScreenProps {}
export const AddVendorScreen: React.FC = () => {
  return (
    <LinearBackgroundWrapper headerShown={true}>
      <ScrollView>
        <AddVendorScreenForm />
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};
