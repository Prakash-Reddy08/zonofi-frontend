import React, { useState } from 'react';
import { SchemesList } from '@zonofi/commerce-schemes-stack';
import moment from 'moment';
import {
  colors,
  LinearGradientCard,
  LoadingSpinner,
  Strings,
} from '@zonofi/shared';
import { View } from 'react-native';
import { Header } from '@zonofi/commerce-design-system';

enum ApiConstance {
  INITIAL = 'INITIAL',
  Loading = 'LOADING',
  SUCCESS = 'SUCCESS',
}

export const SchemesScreen: React.FC = () => {
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().startOf('month').format('YYYY-MM-DD')),
    endDate: new Date(moment().endOf('month').format('YYYY-MM-DD')),
  });

  const [isDateRange, setIsDateRange] = useState(false);
  const [apiStatus, setAPiStatus] = useState(ApiConstance.SUCCESS);

  return (
    <LinearGradientCard
      colors={[
        colors.backgroundLinearGradient.firstColor,
        colors.backgroundLinearGradient.secondColor,
      ]}
      cardStyle={{ flex: 1 }}
    >
      {apiStatus === ApiConstance.Loading ? (
        <View style={{ flex: 1, height: '100vh' }}>
          <LoadingSpinner size={'large'} />
        </View>
      ) : (
        <>
          <Header
            title={Strings.SCHEMES_VIEW}
            dateSelectionRange={dateSelectionRange}
            setDateSelectionRange={setDateSelectionRange}
            isDateRange={isDateRange}
            setIsDateRange={setIsDateRange}
          />
          <SchemesList />
        </>
      )}
    </LinearGradientCard>
  );
};
