import { HomeStackNavProps } from '../../../navigation';
import React, { useState } from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { GradientView } from '@zonofi/seller-design-system';
import { LedgerBalanceCard } from '@zonofi/seller-home-stack';
import { DatePickerModal } from 'react-native-paper-dates';
import moment from 'moment';
import { getFormattedDate } from '@zonofi/seller-utilities';

export const LedgerDetailsScreen: React.FC<
  HomeStackNavProps<'LedgerDetailsScreen'>
> = ({ navigation, route }) => {
  const partyWorkspaceId = route.params.id;
  const [dateRange, setDateRange] = useState({
    startDate: moment().subtract(30).toString(),
    endDate: moment().toString(),
  });
  return (
    <GradientView>
      <LedgerBalanceCard
        partyWorkspaceId={partyWorkspaceId}
        range={dateRange}
      />
    </GradientView>
  );
};
