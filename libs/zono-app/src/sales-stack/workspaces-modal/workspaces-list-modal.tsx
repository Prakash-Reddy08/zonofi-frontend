import { Ref, forwardRef, useMemo } from 'react';
import { FlatList, View } from 'react-native';
import { BottomSheetModalWrapper, Text } from '../../common';
import { colors, globalStyles } from '../../styles';
import { ACTUAL_WIDTH } from '../../constants';
import {
  Workspace,
  clearDataOnWorkspaceSwitch,
  dispatch,
  getRefreshToken,
  getToken,
  getWorkspace,
  getWorkspaces,
  selectWorkspace,
  updateUserInviteId,
  useAppSelector,
  useLazyGetUserPermissionsQuery,
  useRegenerateTokenMutation,
} from '@zonofi/seller-rtk-store';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CurrentWorkspaceCard } from './current-workspace-card';
import { WorkspaceItem } from './workspace-item-card';
import { forceAppReload } from '../../helpers';
import { isIos } from '@zonofi/common';
import { Strings } from '../../locales';

interface WorkspacesListModalProps {
  onBackdropPress: () => void;
}

export const WorkspacesListModal = forwardRef(
  (props: WorkspacesListModalProps, ref: Ref<BottomSheetModal>) => {
    const { onBackdropPress } = props;
    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;
    const activeOffsetY = [-300, 300];
    const snapPoints = useMemo(() => [isIos() ? '65%' : '60%'], []);

    const workspacesList = useAppSelector(getWorkspaces);
    const currentWorkspace = useAppSelector(getWorkspace);
    const token = useAppSelector(getToken) || '';
    const refreshToken = useAppSelector(getRefreshToken) || '';

    const [regenerateToken] = useRegenerateTokenMutation();
    const [getUserPermissions] = useLazyGetUserPermissionsQuery();

    const filteredWorkspaces = useMemo(() => {
      return workspacesList?.filter(
        (workspace) => workspace.id !== currentWorkspace?.id
      );
    }, [currentWorkspace]);

    const handleWorkspaceSelectItem = (workspace: Workspace) => {
      regenerateToken({
        token,
        refreshToken,
        workspaceId: workspace.id,
      })
        .unwrap()
        .then(() => {
          dispatch(selectWorkspace(workspace));
          dispatch(updateUserInviteId(workspace.teamOwnerInviteId || ''));
          getUserPermissions();
          clearDataOnWorkspaceSwitch();
          forceAppReload();
        });
    };

    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={snapPoints}
        backgroundStyle={{
          backgroundColor: colors['lightTheme'].white,
        }}
        topInset={statusBarHeight}
        activeOffsetY={activeOffsetY}
        hasBlur={true}
        enablePanDownToClose={false}
        onBackdropPress={onBackdropPress}
        handleIndicatorStyle={[
          globalStyles.mT10,
          globalStyles.mB14,
          {
            backgroundColor: colors['lightTheme'].mistGray,
            width: ACTUAL_WIDTH * 0.2,
          },
        ]}
      >
        <BottomSheetView
          style={[
            globalStyles.flex1,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          <CurrentWorkspaceCard />

          <View style={[globalStyles.flex1, globalStyles.pH16]}>
            <Text
              style={[
                globalStyles.ttHovesMedium14,
                globalStyles.mT16,
                globalStyles.mB24,
                { color: colors['lightTheme'].black },
              ]}
            >
              {Strings.SWITCH_WORKSPACE}
            </Text>

            <FlatList
              data={filteredWorkspaces}
              renderItem={({ item, index }) => (
                <WorkspaceItem
                  workspace={item}
                  isLast={index === filteredWorkspaces.length - 1}
                  onWorkspaceSelect={handleWorkspaceSelectItem}
                />
              )}
              keyExtractor={(item) => item.id.toString()}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={[
                isIos() ? globalStyles.pB50 : globalStyles.pB30,
              ]}
            />
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
