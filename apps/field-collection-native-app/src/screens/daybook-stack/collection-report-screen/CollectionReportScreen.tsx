import { DayBookStackNavProps } from '../../../navigation';
import React from 'react';
import { GradientView } from '@zonofi/field-collection-design-system';

import {
  CollectionReportList,
  TotalCollectionInfoCard,
} from '@zonofi/field-collection-daybook-stack';

export const CollectionReportScreen: React.FC<
  DayBookStackNavProps<'CollectionReportScreen'>
> = ({ route, navigation }) => {
  const selectedDate = route?.params?.selectedDate;
  return (
    <GradientView>
      <TotalCollectionInfoCard selectedDate={selectedDate} />
      <CollectionReportList selectedDate={selectedDate} />
    </GradientView>
  );
};
