import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, globalStyles } from '../styles';
import { Text, TouchableOpacity, View } from 'react-native';
import { Avatar } from '../common';
import { SVGS } from '../assets';
import {
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerSummaryQuery,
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
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchCustomerSummary, customerSummaryResponse] =
    useLazyGetCustomerSummaryQuery();

  const selectedCustomerSummary = React.useMemo(() => {
    return customerSummaryResponse?.data?.find(
      (x) => x?.workspaceId === selectedPrincipalAccount?.principalWorkspaceId
    );
  }, [customerSummaryResponse, selectedPrincipalAccount]);

  React.useEffect(() => {
    fetchCustomerSummary({
      customerWorkspaceId: workspaceId,
      principalWorkspaceId:
        selectedPrincipalAccount?.principalWorkspaceId ?? '',
    });
  }, []);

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
        <Avatar
          profileUrl={selectedPrincipalAccount.profilePic}
          title={selectedPrincipalAccount.spaceName}
        />
        <View style={[globalStyles.flexColumn]}>
          <Text
            style={[
              globalStyles.poppinMedium16,
              globalStyles.textAlignVerticalBottom,
              { color: colors['lightTheme'].textTertiary },
            ]}
          >
            {_.startCase(selectedPrincipalAccount?.spaceName)}
          </Text>
          <Text
            style={[
              globalStyles.poppinMedium12,
              { color: colors['lightTheme'].white60Opacity },
            ]}
          >
            {selectedCustomerSummary?.distributerCode ?? ''}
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
