import React from 'react';
import { View, Text } from 'react-native';
import {
  AddCustomerHeader,
  AssignComponent,
  GradientButton,
  Strings,
  colors,
  globalStyles,
} from '@zonofi/zono-app';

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
}

export const TeamMemberComponent: React.FC<TeamMemberComponentProps> = ({
  selectedTeamMembersData,
  renderMemberItem,
  onSavePress,
  isSaveDisabled = false,
  isLoading = false,
  onSelectMmeberPress,
}) => {
  return (
    <>
      <AddCustomerHeader
        mainTitle={Strings.SELECT_TEAM_MEMBER}
        mainViewStyle={globalStyles.pB20}
        marginTop={30}
      />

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
          {'Customer firm name'}
        </Text>
      </View>

      <View style={[globalStyles.pH16]}>
        <AssignComponent
          data={selectedTeamMembersData}
          renderItem={({ item, index }) => renderMemberItem({ item, index })}
          title={Strings.ASSIGN_TEAM_MEMBER}
          selectButtonLabel={Strings.SELECT_TEAM_MEMBER}
          margintop={16}
          subTitle={'Select the team members to assign to this customer'}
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
