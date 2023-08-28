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
  getLinkedWorkspaces,
  getSelectedPrincipalAccount,
  updateSelectedPrincipal,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { Avatar } from '../common';
import _ from 'lodash';

interface SideDrawerProps {
  props: DrawerContentComponentProps;
}

export const SideDrawer: React.FC<SideDrawerProps> = ({ props }) => {
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);
  return (
    <SafeAreaView style={[globalStyles.flex1]}>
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
              if (workspace?.id !== selectedPrincipalAccount?.id) {
                dispatch(
                  updateSelectedPrincipal({
                    customerName: workspace?.spaceName,
                    id: workspace?.id,
                    inviteId: workspace?.inviteId,
                    principalWorkspaceId: workspace?.principalWorkspaceId,
                    spaceName: workspace?.spaceName,
                    workspaceId: workspace?.clientWorkspaceId,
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
            </View>
          </TouchableOpacity>
        ))}
      </DrawerContentScrollView>
    </SafeAreaView>
  );
};
