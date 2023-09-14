import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, globalStyles } from '../styles';
import { Text, TouchableOpacity, View } from 'react-native';
import { Avatar } from '../common';
import { SVGS } from '../assets';
import {
  getSelectedPrincipalAccount,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';

interface PrincipalSideBarStackHeaderProps {
  openDrawer: () => void;
  navigateToFeeds: () => void;
}
export const PrincipalSideBarStackHeader: React.FC<
  PrincipalSideBarStackHeaderProps
> = ({ openDrawer, navigateToFeeds }) => {
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);

  return (
    <SafeAreaView
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.pH16,
        { backgroundColor: colors['lightTheme'].midnightBlue },
      ]}
    >
      <TouchableOpacity
        style={[globalStyles.flexRowAlCenter, globalStyles.mV12]}
        onPress={openDrawer}
      >
        <Avatar title={selectedPrincipalAccount.spaceName} />
        <View style={[globalStyles.flexColumn]}>
          <Text
            style={[
              globalStyles.poppinMedium16,
              { color: colors['lightTheme'].textTertiary },
            ]}
          >
            {_.startCase(selectedPrincipalAccount?.spaceName)}
          </Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={navigateToFeeds}
        style={[
          globalStyles.p8,
          globalStyles.borderRd20,
          { backgroundColor: colors['lightTheme'].secondary },
        ]}
      >
        <SVGS.Bell />
      </TouchableOpacity>
    </SafeAreaView>
  );
};
