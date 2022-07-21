import { DayBookStackNavProps } from '../../../navigation';
import React from 'react';
import { GradientView } from '@zonofi/field-collection-design-system';

import {
  CollectionReportList,
  TotalCollectionInfoCard,
} from '@zonofi/field-collection-daybook-stack';

export const CollectionReportScreen: React.FC<
  DayBookStackNavProps<'CollectionReportScreen'>
> = ({ navigation }) => {
  return (
    <GradientView>
      <TotalCollectionInfoCard />
      <CollectionReportList />
    </GradientView>
  );
};
