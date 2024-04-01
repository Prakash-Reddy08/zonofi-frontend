import { SafeAreaView } from 'react-native';
import { BottomNavigationSalesRepStackNavProps } from '../../navigation';
import { MetricsCard, colors, globalStyles } from '@zonofi/zono-app';

export const SalesRepHomeScreen: React.FC<
  BottomNavigationSalesRepStackNavProps<'SalesRepHomeScreen'>
> = () => {
  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        globalStyles.m16,
        globalStyles.gap16,
        { backgroundColor: colors['lightTheme'].grey97Opacity },
      ]}
    >
      <MetricsCard />
    </SafeAreaView>
  );
};
