import React, { useContext, useState } from 'react';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetAllLocationsQuery,
  useUpdateTeamMemberInviteMutation,
  TeamMember,
  getUserData,
} from '@zonofi/seller-rtk-store';
import { StyleSheet, View, Text } from 'react-native';
import {SelectDropDown} from '../MyAccount/selectDropDown';
import { ThemeContext, Button, fontConfig, colors } from '@zonofi/shared';
import { ToastObj, getTag } from './TeamInviteList';
import { ToastType } from '@zonofi/seller-design-system';
import { useGetIsUserPermitted } from '@zonofi/seller-utilities';

interface CFAProps {
  teamMember: TeamMember;
  closeDrawer: () => void;
  setToastMessage: React.Dispatch<React.SetStateAction<ToastObj>>;
  setToast: (val: boolean) => void;
}

export const CFA: React.FC<CFAProps> = ({
  teamMember,
  closeDrawer,
  setToastMessage,
  setToast,
}) => {
  const [isEdit, setIsEdit] = useState(false);
  const currentTheme = useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);
  const { theme } = currentTheme;
  const [fetchCFA, CFAResponse] = useLazyGetAllLocationsQuery();
  const [CFADropDownShown, setCFADropDownShown] = useState(false);
  const [selectedCFAS, setSelectedCFAS] = useState<string[]>([]);
  const [updateTeamMember, updateTeamMemberResponse] =
    useUpdateTeamMemberInviteMutation();
  const [selectedCFA, setSelectedCFA] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [CFAList, setCFAList] = useState<string[]>([]);
  const [CFA_, setCFA] = useState([]);
  const isUserAllowedToUpdateTeamMember = useGetIsUserPermitted([
    'team_member_write',
  ]);
  const userId = useAppSelector(getUserData)?.id;

  const saveChanges = () => {
    updateTeamMember({
      inviteId: teamMember?.id,
      teamMemberDetails: {},
      CFAIds: selectedCFAS,
      workspaceId,
    });
  };

  React.useEffect(() => {
    if (updateTeamMemberResponse?.isSuccess && updateTeamMemberResponse?.data) {
      setToastMessage({
        message: 'CFA assigned successfully',
        title: ToastType.SUCCESS,
      });
      setToast(true);
      closeDrawer();
    } else if (updateTeamMemberResponse?.isError) {
      setToastMessage({
        //@ts-ignore
        message: updateTeamMemberResponse?.error?.data?.message,
        title: ToastType.ERROR,
      });
      setToast(true);
      closeDrawer();
    }
  }, [updateTeamMemberResponse]);

  React.useEffect(() => {
    setCFA(teamMember?.cfas);
    fetchCFA({ workspaceId: workspaceId });
    setSelectedCFAS(teamMember?.cfas.map((x) => x.id));
  }, []);

  React.useEffect(() => {
    if (CFAResponse?.data?.cfas) {
      const CFANames = teamMember?.cfas?.map((x) => x.supplierName);
      const CFAList = CFAResponse?.data?.cfas
        ?.map((y) => y.supplierName)
        .filter((y) => !CFANames.includes(y));
      setCFAList(CFAList);
    }
  }, [CFAResponse]);

  const onDeleteCFA = (id: string) => {
    const CFAList = CFA_.filter((x) => x?.id !== id);
    setCFA(CFAList);
    setSelectedCFAS(selectedCFAS?.filter((x) => x !== id));
  };

  const setDropDown = (clear, list) => {
    const dropDownList =
      searchInput.length > 0 && !clear
        ? CFAResponse?.data?.cfas
            ?.filter((x) =>
              x.supplierName?.toLowerCase().includes(searchInput.toLowerCase())
            )
            .map((y) => y?.supplierName)
        : CFAResponse?.data?.cfas?.map((y) => y.supplierName);
    const names = clear
      ? list?.map((x) => x.supplierName)
      : CFA_?.map((y) => y.supplierName);
    setCFAList(dropDownList?.map((y) => y).filter((y) => !names.includes(y)));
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
              Select CFA Location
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
            {CFA_.map((item) =>
              getTag(
                item?.supplierName,
                item?.supplierName?.length,
                theme?.enableEdit,
                isEdit,
                () => onDeleteCFA(item?.id)
              )
            )}
          </View>
          {isEdit && (
            <SelectDropDown
              data={CFAList ?? []}
              title=""
              containerStyles={[
                styles.selectContainerStyle,
                { borderColor: 'transparent' },
              ]}
              disabled={!isEdit}
              isSearchDropdown={true}
              dropDownContainerStyles={[styles.dropDownContainerStyles]}
              showDropdown={CFADropDownShown}
              setShowDropdown={setCFADropDownShown}
              selectedValue={searchInput?.length > 0 ? searchInput : ''}
              multiOption
              searchText={(x: string) => {
                setSearchInput(x);
                setSelectedCFA(x);
                setDropDown(false, []);
              }}
              labelStyles={{
                color: '#BFC0C2',
                zIndex: -1,
              }}
              changeSelected={(v: string) => {
                setSelectedCFA(v);
                const CFA = CFAResponse?.data?.cfas?.find(
                  (x) => x.supplierName === v
                );
                const isValueIncludes = CFA_.some((x) => x?.supplierName === v);
                if (!isValueIncludes) {
                  // setCFA([...CFA_, { id: CFA?.id, supplierName: v }]);  // uncomment this line for multi cfa selection
                  setCFA([{ id: CFA?.id, supplierName: v }]);  // comment for multi selection
                }
                const CFANames = CFA_?.map((x) => x.supplierName);
                setCFAList(
                  CFAList?.map((y) => y).filter((y) => !CFANames.includes(y))
                );
                const list = [...CFA_, { id: CFA?.id, supplierName: v }];
                setDropDown(true, list);
                // uncomment the below code for multi cfa selection
                // setSelectedCFAS(
                //   [...selectedCFAS, CFA.id].filter(
                //     (each, index, array) => array.indexOf(each) === index
                //   )
                // );
                setSelectedCFAS([ CFA.id]); 
                setSearchInput('');  // comment for multi selection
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
              text={isEdit ? 'Save Changes' : 'Assign CFA'}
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

