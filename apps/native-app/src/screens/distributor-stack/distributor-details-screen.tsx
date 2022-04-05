import { LinearBackgroundWrapper } from '@zonofi/design-system';
import { DistributorForm } from '@zonofi/distributor-stack';
import React from 'react';
import { ScrollView } from 'react-native';
import { VendorStackParamList } from '../../navigation/stack-param-list';

// eslint-disable-next-line @typescript-eslint/no-empty-interface
interface DistributorDetailsScreenProps {}
export const DistributorDetailsScreen: React.FC = () => {
  return (
    <LinearBackgroundWrapper headerShown={true}>
      <ScrollView>
        <DistributorForm />
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};
