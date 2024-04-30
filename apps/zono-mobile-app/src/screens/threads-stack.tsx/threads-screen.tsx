import { View } from 'react-native';
import { ThreadsStackNavProps } from '../../navigation';
import {
  FeedsModal,
  InviteUserType,
  Strings,
  TopHeader,
  colors,
  getFormattedName,
  globalStyles,
} from '@zonofi/zono-app';
import { DrawerActions } from '@react-navigation/native';
import React from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  EntityType,
  getUserData,
  getWorkspace,
  store,
} from '@zonofi/seller-rtk-store';

export const ThreadsScreen: React.FC<ThreadsStackNavProps<'ThreadsScreen'>> = ({
  navigation,
  route,
}) => {
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const handlePresentModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

  const userData = getUserData(store.getState());
  const workspace = getWorkspace(store.getState());
  const isSalesRoleEnabled = userData.inviteUserType === InviteUserType.SALES;
  const firmNameWithLabel = React.useMemo(() => {
    const firmName = getFormattedName(workspace?.spaceName || '');
    return isSalesRoleEnabled ? `Sales Rep · ${firmName}` : firmName;
  }, [isSalesRoleEnabled, workspace]);

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].homeScreen.backgroundColor },
        {
          marginBottom: route?.params?.bottomInsets
            ? route?.params?.bottomInsets + 10
            : 80,
        },
      ]}
    >
      <TopHeader
        onOpenMenuDrawer={() => {
          navigation?.dispatch(DrawerActions?.toggleDrawer());
        }}
        headerText={Strings.THREADS}
        subHeaderText={firmNameWithLabel}
        onNavigateToFeeds={() => {
          handlePresentModalPress();
        }}
      />
      <FeedsModal
        ref={bottomSheetModalRef}
        entityTypes={[EntityType.Order, EntityType.Claim]}
      />
    </View>
  );
};
