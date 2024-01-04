import React, { useContext, useState } from 'react';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetDivisionsQuery,
  Division_,
  useAssignTeamMemberToDivisionMutation,
  getUserData,
  TeamMember,
} from '@zonofi/seller-rtk-store';
import { StyleSheet, View, Text } from 'react-native';
import {SelectDropDown} from '../MyAccount/selectDropDown';
import { ThemeContext, Button, fontConfig, colors } from '@zonofi/shared';
import { ToastObj, getTag } from './TeamInviteList';
import { ToastType } from '@zonofi/seller-design-system';
import { useGetIsUserPermitted } from '@zonofi/seller-utilities';

interface DivisionsProps {
  teamMember: TeamMember;
  closeDrawer: () => void;
  setToastMessage: React.Dispatch<React.SetStateAction<ToastObj>>;
  setToast: (val: boolean) => void;
}

export const Divisions: React.FC<DivisionsProps> = ({
  teamMember,
  closeDrawer,
  setToastMessage,
  setToast,
}) => {
  const [isEdit, setIsEdit] = useState(false);
  const currentTheme = useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);
  const { theme } = currentTheme;
  const [fetchDivisions, divisionsResponse] = useLazyGetDivisionsQuery();
  const [divisionsDropDownShown, setDivisionsDropDownShown] = useState(false);
  const [selectedDivisions, setSelectedDivisions] = useState<string[]>([]);
  const [assignTeamMember, assignTeamMemberResponse] =
    useAssignTeamMemberToDivisionMutation();
  const [selectedDivision, setSelectedDivision] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [divisionsList, setDivisionsList] = useState<string[]>([]);
  const [divisions_, setDivisions] = useState([]);
  const isUserAllowedToUpdateTeamMember = useGetIsUserPermitted([
    'team_member_write',
  ]);
  const userId = useAppSelector(getUserData)?.id;

  const saveChanges = () => {
    assignTeamMember({
      teamMemberId: teamMember.id,
      divisionIds: selectedDivisions,
      workspaceId,
    });
  };

  React.useEffect(() => {
    if (assignTeamMemberResponse?.isSuccess && assignTeamMemberResponse?.data) {
      setToastMessage({
        message: 'Divisions assigned successfully',
        title: ToastType.SUCCESS,
      });
      setToast(true);
      closeDrawer();
    } else if (assignTeamMemberResponse?.isError) {
      setToastMessage({
        //@ts-ignore
        message: assignTeamMemberResponse?.error?.data?.message,
        title: ToastType.ERROR,
      });
      setToast(true);
      closeDrawer();
    }
  }, [assignTeamMemberResponse]);

  React.useEffect(() => {
    setDivisions(teamMember.divisions);
    fetchDivisions({ workspaceId: workspaceId });
    setSelectedDivisions(teamMember.divisions?.map((x) => x.id));
  }, []);

  React.useEffect(() => {
    if (divisionsResponse?.data?.divisions) {
      const divisionNames = teamMember.divisions?.map((x) => x.name);
      const divisionsList = divisionsResponse?.data?.divisions
        ?.map((y) => y.name)
        .filter((y) => !divisionNames.includes(y));
      setDivisionsList(divisionsList);
    }
  }, [divisionsResponse]);

  const onDeleteDivision = (id: string) => {
    const divisionsList = divisions_.filter((x) => x?.id !== id);
    setDivisions(divisionsList);
    setSelectedDivisions(selectedDivisions?.filter((x) => x !== id));
  };

  const setDropDown = (clear, list) => {
    const dropDownList =
      searchInput.length > 0 && !clear
        ? divisionsResponse?.data?.divisions
            ?.filter((x) =>
              x.name?.toLowerCase().includes(searchInput.toLowerCase())
            )
            .map((y) => y?.name)
        : divisionsResponse?.data?.divisions?.map((y) => y.name);
    const names = clear
      ? list?.map((x) => x.name)
      : divisions_?.map((y) => y.name);
    setDivisionsList(
      dropDownList?.map((y) => y).filter((y) => !names.includes(y))
    );
  };

  return (
    <View style={styles.container}>
      <View style={{ width: '100%' }}>
        {isUserAllowedToUpdateTeamMember &&
         userId !== teamMember.userId &&
         teamMember.inviteType !== 'teamowner' && (
            <Text
              style={{
                fontSize: 16,
                marginTop: 12,
                marginBottom: 3,
                color: theme.enableEdit ? '#9295A5' : theme.text.primary,
                fontFamily: theme.fontConfig.semiBold.fontFamily,
              }}
            >
              Select Divisions
            </Text>
          )}
        <View
          style={[
            styles.border,
            { borderColor: isEdit ? '#29346280' : 'transparent' },
          ]}
        >
          <View
            style={{
              flexDirection: 'row',
              height: 'auto',
              flexWrap: 'wrap',
              width: 'auto',
              maxWidth: '100%',
            }}
          >
            {divisions_.map((item) =>
              getTag(item.name, 12, theme?.enableEdit, isEdit, () =>
                onDeleteDivision(item?.id)
              )
            )}
          </View>
          {isEdit && (
            <SelectDropDown
              data={divisionsList ?? []}
              title=""
              containerStyles={[
                styles.selectContainerStyle,
                { borderColor: 'transparent' },
              ]}
              disabled={!isEdit}
              isSearchDropdown={true}
              dropDownContainerStyles={[styles.dropDownContainerStyles]}
              showDropdown={divisionsDropDownShown}
              setShowDropdown={setDivisionsDropDownShown}
              selectedValue={searchInput?.length > 0 ? searchInput : ''}
              multiOption
              searchText={(x: string) => {
                setSearchInput(x);
                setSelectedDivision(x);
                setDropDown(false, []);
              }}
              labelStyles={{
                color: '#BFC0C2',
                zIndex: -1,
              }}
              changeSelected={(v: string) => {
                setSelectedDivision(v);
                const division = divisionsResponse?.data?.divisions?.find(
                  (x) => x.name === v
                );
                const isValueIncludes = divisions_.some((x) => x?.name === v);
                if (!isValueIncludes) {
                  setDivisions([...divisions_, { id: division?.id, name: v }]);
                }
                const list = [...divisions_, { id: division?.id, name: v }];
                setDropDown(true, list);
                setSelectedDivisions(
                  [...selectedDivisions, division.id].filter(
                    (each, index, array) => array.indexOf(each) === index
                  )
                );
                setSearchInput('');
              }}
              onOpen={() => {}}
            />
          )}
        </View>
      </View>
      {isUserAllowedToUpdateTeamMember &&
        userId !== teamMember.userId &&
        teamMember.inviteType !== 'teamowner' && (
          <View style={styles.button}>
            <Button
              variant={'gradient'}
              text={isEdit ? 'Save Changes' : 'Assign Divisions'}
              onPress={() => {
                !isEdit ? setIsEdit(true) : saveChanges();
              }}
              gradientColors={Object.values(theme.gradientButton)}
              textStyle={[
                styles.buttonText,
                { fontFamily: theme.fontConfig.regular.fontFamily },
              ]}
            />
          </View>
        )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: '83.5%',
    width: '100%',
    padding: 20,
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  textInputStyle: {
    fontSize: 16,
  },
  flexRow: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
  },
  button: { height: 56, width: '100%' },
  buttonText: {
    ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
  border: {
    borderStyle: 'solid',
    borderWidth: 1,
    height: 'auto',
    paddingHorizontal: 10,
    paddingTop: 10,
    borderRadius: 8,
    width: '100%',
  },
  selectContainerStyle: {
    height: 50,
    width: '105%',
    marginTop: 20,
    paddingRight: 6,
    marginBottom: -25,
    marginLeft: -14,
  },
  dropDownContainerStyles: {
    width: 480,
    borderColor: '#29346280',
    zIndex: 420000000,
  },
});
