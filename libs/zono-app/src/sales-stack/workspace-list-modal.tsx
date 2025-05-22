import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { Ref, forwardRef } from 'react';
import {
  Avatar,
  BottomSheetModalWrapper,
  Divider,
  Text,
  TouchableEvent,
} from '../common';
import { colors, globalStyles } from '../styles';
import { ScrollView, View } from 'react-native';
import React from 'react';
import { ACTUAL_WIDTH } from '../constants';
import {
  getWorkspace,
  getWorkspaces,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '../assets';

interface WorkspaceListModalProps {
  onBackdropPress: () => void;
}

export const WorkspaceListModal = forwardRef(
  (props: WorkspaceListModalProps, ref: Ref<BottomSheetModal>) => {
    const { onBackdropPress } = props;
    const snapPoints = React.useMemo(() => ['55%'], []);

    const workspacesList = useAppSelector(getWorkspaces);
    const currentWorkspace = useAppSelector(getWorkspace);
    
    return (
      <BottomSheetModalWrapper
        ref={ref}
        //@ts-ignore
        snapPoints={snapPoints}
        backgroundStyle={{
          backgroundColor: colors['lightTheme'].white,
        }}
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
          <View style={[globalStyles.pH16]}>
            <View style={[globalStyles.alCentJcCenter, globalStyles.mB12]}>
              <Avatar
                size={60}
                title={currentWorkspace?.spaceName}
                styles={[globalStyles.borderRd20]}
                labelStyles={[
                  globalStyles.ttHovesRegular16,
                  { color: colors['lightTheme'].jetBlack },
                ]}
              />
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  globalStyles.mT8,
                  { color: colors['lightTheme'].black },
                ]}
              >
                {currentWorkspace?.spaceName}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesRegular14,
                  globalStyles.mT4,
                  { color: colors['lightTheme'].ironGray },
                ]}
              >
                {currentWorkspace?.code}
              </Text>
            </View>

            <Divider
              style={{
                height: 1.5,
                backgroundColor: colors['lightTheme'].snowColor,
              }}
            />
            <View style={[globalStyles.mV16]}>
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  globalStyles.mB12,
                  { color: colors['lightTheme'].black },
                ]}
              >
                {'Switch Workspace'}
              </Text>
              <ScrollView>
                {workspacesList
                  ?.filter((workspace) => workspace.id !== currentWorkspace?.id)
                  .map((workspace) => (
                    <View key={workspace.id}>
                      <TouchableEvent
                        activeOpacity={0.7}
                        style={[
                          globalStyles.flexRowAlCenterJcSpaceBetn,
                          globalStyles.mV12,
                          globalStyles.pR12
                        ]}
                      >
                        <View style={[globalStyles.flexRowAlCenter]}>
                          <Avatar
                            size={40}
                            title={workspace.spaceName}
                            styles={[globalStyles.borderRd12]}
                            labelStyles={[
                              globalStyles.ttHovesRegular14,
                              { color: colors['lightTheme'].jetBlack },
                            ]}
                          />
                          <View style={[globalStyles.mL12]}>
                            <Text
                              style={[
                                globalStyles.ttHovesMedium16,
                                { color: colors['lightTheme'].black },
                              ]}
                            >
                              {workspace.spaceName}
                            </Text>
                            <Text
                              style={[
                                globalStyles.ttHovesRegular12,
                                globalStyles.mT4,
                                { color: colors['lightTheme'].ironGray },
                              ]}
                            >
                              {workspace.code}
                            </Text>
                          </View>
                        </View>

                        <SVGS.ArrowForwardBlack />
                      </TouchableEvent>
                      <Divider
                        style={{
                          height: 1.5,
                          backgroundColor: colors['lightTheme'].snowColor,
                        }}
                      />
                    </View>
                  ))}
              </ScrollView>
            </View>
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
