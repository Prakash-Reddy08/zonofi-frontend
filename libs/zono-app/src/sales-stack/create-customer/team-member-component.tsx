import React from 'react';
import { View, Text } from 'react-native';
import { AddCustomerHeader } from './add-member-header';
import { Strings } from '../../constants';
import { colors, globalStyles } from '../../styles';
import { GradientButton, Toast } from '../../common';
import { AssignComponent } from './assign-component';

export interface TeamMemberComponentProps {
  selectedTeamMembersData: any[];
  renderMemberItem: ({
    item,
    index,
  }: {
    item: any;
    index: number;
  }) => React.ReactElement;
  onSavePress: () => void;
  isSaveDisabled?: boolean;
  isLoading?: boolean;
  onSelectMmeberPress: () => void;
  customerName: string;
  isMemberAssignedCalled: boolean;
  leftButtonPress?: () => void;
}

export const TeamMemberComponent: React.FC<TeamMemberComponentProps> = ({
  selectedTeamMembersData,
  renderMemberItem,
  onSavePress,
  isSaveDisabled = false,
  isLoading = false,
  onSelectMmeberPress,
  customerName,
  isMemberAssignedCalled = false,
  leftButtonPress = () => {},
}) => {
  return (
    <>
      <AddCustomerHeader
        mainTitle={Strings.SELECT_TEAM_MEMBER}
        mainViewStyle={globalStyles.pB20}
        marginTop={30}
        leftButtonPress={leftButtonPress}
        leftButtonLabel={isMemberAssignedCalled ? Strings.CLOSE : ''}
      />
      <Toast />
      <View
        style={[
          globalStyles.pV12,
          globalStyles.pH20,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesMedium16,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >
          {customerName}
        </Text>
      </View>

      <View style={[globalStyles.pH12, globalStyles.flex1, globalStyles.pB70]}>
        <AssignComponent
          data={selectedTeamMembersData}
          renderItem={({ item, index }) => renderMemberItem({ item, index })}
          title={Strings.ASSIGN_TEAM_MEMBER}
          selectButtonLabel={Strings.SELECT_TEAM_MEMBER}
          margintop={16}
          subTitle={Strings.SELECT_TEAM_MEMEBER_SUB}
          onSelectPress={onSelectMmeberPress}
          onSelectTop={10}
        />
      </View>

      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posBottom10,
          globalStyles.posLeft16,
          globalStyles.posRight16,
        ]}
      >
        <GradientButton
          onPress={onSavePress}
          text={Strings.SAVE}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={isSaveDisabled}
          isLoading={isLoading}
        />
      </View>
    </>
  );
};
