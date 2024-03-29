import { SafeAreaView } from 'react-native';
import { BottomNavigationSalesRepStackNavProps } from '../../navigation';
import { colors, globalStyles } from '@zonofi/zono-app';

export const SalesRepHomeScreen: React.FC<
  BottomNavigationSalesRepStackNavProps<'SalesRepHomeScreen'>
> = () => {
  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].grey97Opacity },
      ]}
    >
        
    </SafeAreaView>
  );
};
