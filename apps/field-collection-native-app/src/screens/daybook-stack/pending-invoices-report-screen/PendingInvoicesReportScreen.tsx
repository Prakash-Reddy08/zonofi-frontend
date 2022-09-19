import { DayBookStackNavProps } from '../../../navigation';
import React from 'react';
import { GradientView } from '@zonofi/field-collection-design-system';

import {
  CollectionReportList,
  PendingInvoicesReportList,
  PendingInvoicesSummaryCard,
  TotalCollectionInfoCard,
} from '@zonofi/field-collection-daybook-stack';

export const PendingInvoicesReportScreen: React.FC<
  DayBookStackNavProps<'CollectionReportScreen'>
> = ({ route, navigation }) => {
  const selectedDate = route?.params?.selectedDate;
  return (
    <GradientView>
      <PendingInvoicesSummaryCard/>
      <PendingInvoicesReportList selectedDate={selectedDate} />
    </GradientView>
  );
};
