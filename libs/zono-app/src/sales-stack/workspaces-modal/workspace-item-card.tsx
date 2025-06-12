import React from 'react';
import { View } from 'react-native';
import { Avatar, Divider, Text, TouchableEvent } from '../../common';
import { colors, globalStyles } from '../../styles';
import { Workspace } from '@zonofi/seller-rtk-store';
import { SVGS } from '../../assets';

interface WorkspaceItemProps {
  workspace: Workspace;
  onWorkspaceSelect: (workspace: Workspace) => void;
  isLast: boolean;
}

export const WorkspaceItem: React.FC<WorkspaceItemProps> = ({
  workspace,
  onWorkspaceSelect,
  isLast,
}) => (
  <>
    <TouchableEvent
      key={workspace?.id}
      style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pR16]}
      onPress={() => onWorkspaceSelect(workspace)}
    >
      <View style={globalStyles.flexRowAlCenter}>
        <Avatar
          size={40}
          id={workspace?.code}
          title={workspace?.spaceName}
          styles={[globalStyles.borderRd12]}
          labelStyles={[
            globalStyles.ttHovesRegular14,
            { color: colors.lightTheme.jetBlack },
          ]}
        />
        <View style={globalStyles.mL12}>
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              { color: colors.lightTheme.black },
            ]}
          >
            {workspace?.spaceName}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesRegular12,
              globalStyles.mT4,
              { color: colors.lightTheme.ironGray },
            ]}
          >
            {workspace?.code}
          </Text>
        </View>
      </View>
      <SVGS.ArrowForwardBlack width={24} height={24} />
    </TouchableEvent>
    {!isLast && (
      <Divider
        style={[
          globalStyles.mV12,
          { height: 1.5, backgroundColor: colors.lightTheme.snowColor },
        ]}
      />
    )}
  </>
);
