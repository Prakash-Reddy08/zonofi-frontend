import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
} from '@react-navigation/drawer';
import { Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Strings } from '../constants';
import {
  dispatch,
  getBottomTabBarHeight,
  getLinkedWorkspaces,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateSelectedPrincipal,
  useAppSelector,
  useLazyGetCustomerSummaryQuery,
} from '@zonofi/seller-rtk-store';
import { Avatar } from '../common';
import _ from 'lodash';
import { SVGS } from '../assets';
import React from 'react';
import { useFocusEffect } from '@react-navigation/native';

interface SideDrawerProps {
  props: DrawerContentComponentProps;
}

export const SideDrawer: React.FC<SideDrawerProps> = ({ props }) => {
  const bottomTabBarHeight = useAppSelector(getBottomTabBarHeight);
  const bottomInsets = React.useMemo(
    () => bottomTabBarHeight,
    [bottomTabBarHeight]
  );
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchCustomerSummary, customerSummaryResponse] =
    useLazyGetCustomerSummaryQuery();

  useFocusEffect(
    React.useCallback(() => {
      if (workspaceId) {
        fetchCustomerSummary({
          customerWorkspaceId: workspaceId,
          principalWorkspaceId:
            selectedPrincipalAccount?.principalWorkspaceId ?? '',
        });
      }
    }, [workspaceId])
  );

  return (
    <SafeAreaView
      style={[globalStyles.flex1, { marginBottom: bottomInsets + 10 }]}
    >
      <DrawerContentScrollView {...props} stickyHeaderIndices={[0]}>
        <View
          style={[
            globalStyles.mH12,
            globalStyles.flex1,
            { backgroundColor: colors['lightTheme'].secondary },
          ]}
        >
          <Text
            style={[
              globalStyles.poppinSemiBold18,
              { color: colors['lightTheme'].textPrimary },
            ]}
          >
            {Strings.PRINCIPALS}
          </Text>
        </View>
        {linkedWorkSpaces?.map((workspace, index) => (
          <TouchableOpacity
            key={index}
            style={[
              globalStyles.flexRowAlCenter,
              globalStyles.mV12,
              globalStyles.pV12,
              {
                backgroundColor:
                  workspace?.id === selectedPrincipalAccount?.id
                    ? colors['lightTheme'].brandiesBlue10PercentOpacity
                    : colors['lightTheme'].white,
              },
            ]}
            onPress={() => {
              props.navigation.closeDrawer();
              if (workspace?.id !== selectedPrincipalAccount?.id) {
                dispatch(
                  updateSelectedPrincipal({
                    customerName: workspace?.spaceName,
                    id: workspace?.id,
                    inviteId: workspace?.inviteId,
                    principalWorkspaceId: workspace?.principalWorkspaceId,
                    spaceName: workspace?.spaceName,
                    workspaceId: workspace?.clientWorkspaceId,
                    profilePic: workspace?.profilePic,
                  })
                );
              }
            }}
          >
            <Avatar
              profileUrl={workspace?.profilePic}
              title={workspace?.spaceName}
            />
            <View style={[globalStyles.flexColumn]}>
              <Text
                style={[
                  globalStyles.poppinMedium16,
                  { color: colors['lightTheme'].textPrimary },
                ]}
              >
                {_.startCase(workspace.spaceName)}
              </Text>
              {customerSummaryResponse.isSuccess && (
                <Text
                  style={[
                    globalStyles.poppinMedium12,
                    { color: colors['lightTheme'].grey87Opacity },
                  ]}
                >
                  {customerSummaryResponse.data?.find(
                    (x) => x?.workspaceId === workspace?.principalWorkspaceId
                  )?.distributerCode ?? ''}
                </Text>
              )}
            </View>
          </TouchableOpacity>
        ))}
      </DrawerContentScrollView>
      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.mH16,
          globalStyles.mB8,
        ]}
      >
        <View style={[globalStyles.flexRowAlCenter]}>
          <Text
            style={[
              globalStyles.poppinMedium10,
              { color: colors['lightTheme'].textPrimary },
            ]}
          >
            {Strings.POWERED_BY}{' '}
          </Text>
          <SVGS.PharmarackHorizontal />
        </View>
        <Text
          style={[
            globalStyles.poppinRegular10,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          V 1.1.0 (UAT)
        </Text>
      </View>
    </SafeAreaView>
  );
};
