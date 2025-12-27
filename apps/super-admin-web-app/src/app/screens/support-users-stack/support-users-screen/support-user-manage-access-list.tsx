import React, { useContext } from 'react';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  Avatar,
  Button,
  DropDownOptions,
  Modal,
  ModalType,
  SHARED_SVGS,
  SelectDropDown,
  ThemeContext,
  WarningModal,
  colors,
} from '@zonofi/shared';
import { SHARED_SVGS as SVGS } from '@zonofi/shared';
import { isEmpty } from 'lodash';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import {
  CustomerWorkspace,
  MappedWorskpaceForSupportResponse,
  ColumnConfig,
  ColumnKey,
  dispatch,
  getSelectedSupportUser,
  updateSelectedSupportUser,
  useAddSupportUserMutation,
  useAppSelector,
  useDeleteCustomerMutation,
  useLazyGetAllCfaLocationsQuery,
  useLazyGetSupportUserQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { useLocation, useParams } from 'react-router-dom';
import { Toast, ToastType } from '@zonofi/seller-design-system';
import { GetString } from '@zonofi/zo-components';

const initialRoleList = [
  { id: 'cfa', mainText: 'CFA' },
  { id: 'member', mainText: 'Member' },
  { id: 'adm', mainText: 'Admin' },
];

interface Props {
  accessList: CustomerWorkspace[];
  columnConfig: any;
  handleSelect: (id: string) => void;
  selectedIds: string[];
  setSelectedIds: (selectedIds: string[]) => void;
  isOpenModal: boolean;
  setIsOpenModal: (isOpenModal: boolean) => void;
}

enum ActionType {
  EDIT_ACCESS = 'edit',
  DELETE_ACCESS = 'delete',
  ADD_ACCESS = 'add',
}

interface AccessDetails {
  customerName: string;
  role: string;
  userType: string;
  cfaLocationId: string;
  expiryDate: string;
  actionType: ActionType;
}

export const SupportUserManageAccessList: React.FC<Props> = ({
  accessList,
  columnConfig,
  handleSelect,
  selectedIds,
  isOpenModal,
  setIsOpenModal,
  setSelectedIds,
}) => {
  const initialAccessDetails = {
    customerName: '',
    role: '',
    userType: '',
    cfaLocationId: '',
    expiryDate: '',
    actionType: ActionType.ADD_ACCESS,
  };

  const initialToastState = {
    isOpen: false,
    title: '',
    description: '',
    type: ToastType.SUCCESS,
  };

  const { theme } = useContext(ThemeContext);

  const selectedSupportUser: MappedWorskpaceForSupportResponse = useAppSelector(
    getSelectedSupportUser
  );
  const [showWarningModal, setShowWarningModal] = React.useState(false);
  const [deleteCustomer, deletedCustomerResponse] = useDeleteCustomerMutation();
  const [createUser, createUserResponse] = useAddSupportUserMutation();

  const [fetchCFA, CFAResponse] = useLazyGetAllCfaLocationsQuery();
  const [fetchSupportUser, fetchSupportUserResponse] =
    useLazyGetSupportUserQuery();

  const [roleList, setRoleList] = React.useState(initialRoleList);
  const { userId } = useParams();
  console.log(userId, 'return the ');

  const [toastState, setToastState] = React.useState(initialToastState);
  const [selectedWorkspace, setSelectedWorkspace] =
    React.useState<CustomerWorkspace>();
  const location = useLocation();
  const [accessDetails, setAccessDetails] =
    React.useState<AccessDetails>(initialAccessDetails);

  //  principal & cfa
  const isWorkspacePrincipal =
    selectedWorkspace?.id &&
    !selectedWorkspace?.isBuyer &&
    selectedWorkspace?.isSeller;

  const isUserActionDisable = React.useMemo(() => {
    return (
      !accessDetails?.customerName ||
      !accessDetails?.role ||
      !accessDetails.userType ||
      !accessDetails.expiryDate ||
      (accessDetails?.role === 'cfa' ? !accessDetails?.cfaLocationId : false)
    );
  }, [accessDetails]);

  const cfaLocationList = React.useMemo(() => {
    return (
      CFAResponse?.data?.cfas?.cfas?.map((cfa) => {
        return {
          mainText: cfa?.supplierName,
          id: cfa?.id,
        };
      }) ?? []
    );
  }, [CFAResponse]);

  const onUpdateUser = () => {
    let workspaceRoleDetails = [];
    if (selectedIds?.length > 0) {
      workspaceRoleDetails = selectedIds?.map((each) => {
        return {
          workspaceId: each,
          roles: [accessDetails.role],
          userType: accessDetails.role === 'cfa' ? 'CFA' : 'Member',
          cfaId: accessDetails.cfaLocationId,
          startDate: new Date().toISOString(),
          endDate: accessDetails?.expiryDate,
        };
      });
    } else {
      workspaceRoleDetails = [
        {
          workspaceId: selectedWorkspace?.id,
          roles: [accessDetails.role],
          userType: accessDetails.role === 'cfa' ? 'CFA' : 'Member',
          cfaId: accessDetails.cfaLocationId,
          startDate: new Date().toISOString(),
          endDate: accessDetails?.expiryDate,
        },
      ];
    }

    // if (accessDetails.actionType === ActionType.ADD_ACCESS) {
    //   existingWorkspacesRole.push(newWorkspaceRole);
    // } else {
    //   const foundIndex = existingWorkspacesRole?.findIndex(
    //     (item) => item.workspaceId === selectedWorkspace?.id
    //   );
    //   if (foundIndex !== -1) {
    //     existingWorkspacesRole[foundIndex] = newWorkspaceRole;
    //   }
    // }

    const body = {
      userId: selectedSupportUser?.id,
      firstName: selectedSupportUser?.firstName,
      mobile: selectedSupportUser?.mobile,
      role: 'support',
      email: selectedSupportUser?.email,
      workspaceRoles: workspaceRoleDetails,
    };

    createUser(body);
    setIsOpenModal(false);
  };

  const onEditHandler = (customerWorkspace: CustomerWorkspace) => {
    //  customer is principal or cfa
    if (!customerWorkspace.isBuyer && customerWorkspace.isSeller) {
      setRoleList(initialRoleList);
    } else {
      setRoleList(initialRoleList.filter((role) => role.id !== 'cfa'));
    }

    const foundWorkSpaceRoleEntry = selectedSupportUser?.workspaceRoles?.find(
      (item) => item?.workspace?.id === customerWorkspace?.id
    );

    console.log('foundWorkSpaceRoleEntry ', foundWorkSpaceRoleEntry);
    setAccessDetails({
      actionType: ActionType.EDIT_ACCESS,
      customerName: customerWorkspace.spaceName,
      role: foundWorkSpaceRoleEntry?.workspaceRole?.slug,
      userType:
        foundWorkSpaceRoleEntry?.workspaceRole.title === 'CFA'
          ? 'CFA'
          : 'Member',
      cfaLocationId: foundWorkSpaceRoleEntry?.cfaId ?? '',
      expiryDate: foundWorkSpaceRoleEntry?.endDate,
    });
    setSelectedWorkspace(customerWorkspace);

    setIsOpenModal(true);
  };

  const inputList = React.useMemo(() => {
    return [
      {
        title: 'Customer Name*',
        optionList: [],
        initialValue: [
          {
            id: accessDetails.customerName,
            mainText: accessDetails.customerName,
          },
        ],
        disabled: true,
      },
      {
        title: 'Role*',
        optionList: roleList,
        initialValue: roleList.filter((role) => role.id === accessDetails.role),
        onSelect: (role: string) => {
          setAccessDetails((prev) => ({
            ...prev,
            role,
            userType: role === 'cfa' ? 'CFA' : 'Member',
            cfaLocationId: role === 'cfa' ? '' : accessDetails.cfaLocationId,
          }));
        },
      },
      {
        title: 'Type*',
        optionList: [],
        disabled: true,
        initialValue: [
          {
            id: accessDetails.userType,
            mainText: accessDetails.userType,
          },
        ],
      },
      {
        title: 'Select CFA Location*',
        enableSearch: true,
        optionList: cfaLocationList,
        initialValue: cfaLocationList.filter(
          (cfaLocation: DropDownOptions) =>
            cfaLocation?.id === accessDetails?.cfaLocationId
        ),
        onSelect: (cfaLocationId: string) => {
          setAccessDetails((prev) => ({ ...prev, cfaLocationId }));
        },
      },
    ];
  }, [selectedWorkspace, accessDetails, cfaLocationList]);

  const inputFieldForm = () => {
    const foundWorkSpaceRoleEntry = selectedSupportUser?.workspaceRoles?.find(
      (item) => item?.workspace?.id === selectedWorkspace?.id
    );
    return (
      <div
        style={{
          padding: '16px',
          paddingBottom: '10px',
          backgroundColor: 'white',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        <div
          style={{
            fontFamily: theme.fontConfig.bold.fontFamily,
            fontWeight: 'bold',
            fontSize: 24,
            color: colors.raisinBlack.secondary,
            marginBottom: 2,
          }}
        >
          {accessDetails.actionType === ActionType.EDIT_ACCESS
            ? 'Edit Access'
            : 'Add Access'}
        </div>
        {inputList
          .filter((inputItem) =>
            accessDetails.role !== 'cfa' &&
            inputItem.title === 'Select CFA Location*'
              ? false
              : true
          )
          .map((inputProps) => (
            <SelectDropDown
              {...inputProps}
              inlineView={true}
              containerStyle={{
                flex: 1,
              }}
              textStyle={{
                fontSize: 14,
              }}
              arrowSize={12}
              inputHeight={50}
            />
          ))}
        <div style={{ flex: 1 }}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              label={'Expiry Date*'}
              value={
                isEmpty(foundWorkSpaceRoleEntry?.endDate)
                  ? null
                  : dayjs(foundWorkSpaceRoleEntry?.endDate)
              }
              minDate={dayjs(new Date())}
              onChange={(expiryDate) =>
                setAccessDetails((prev) => ({
                  ...prev,
                  expiryDate: dayjs(expiryDate).format(
                    'YYYY-MM-DDTHH:mm:ss.SSS[Z]'
                  ),
                }))
              }
              format="DD/MM/YYYY"
              sx={{
                width: '100%',
                '& .MuiInputLabel-root': {
                  color: '#1D1D1D',
                  fontWeight: '800',
                  fontFamily: theme.fontConfig.bold.fontFamily,
                  fontSize: 14,
                },
                '& .MuiInputBase-root': {
                  height: 50,
                },
                '& .MuiInputLabel-root.Mui-focused': { color: '#979797' }, //styles the label
                '& .MuiOutlinedInput-root': {
                  '&:hover > fieldset': {
                    borderColor: '#29346280',
                  },
                  borderRadius: '5px',
                  borderWidth: '3px',
                  fontSize: 14,
                },
              }}
            />
          </LocalizationProvider>
        </div>
        <Button
          variant={isUserActionDisable ? 'plain' : 'gradient'}
          text={
            accessDetails.actionType === ActionType.EDIT_ACCESS
              ? 'Save'
              : 'Add Access'
          }
          onPress={() => {
            setIsOpenModal(false);
            onUpdateUser();
          }}
          gradientColors={Object.values(theme.gradientButton)}
          plainColor={theme.disabledButton.background}
          textStyle={{
            ...theme.fontConfig.regular,
            color: isUserActionDisable
              ? theme.disabledButton.text
              : colors.white.color,
            fontSize: 16,
            textAlign: 'center',
          }}
          disabled={isUserActionDisable}
          outerStyle={{ marginTop: 10 }}
        />
      </div>
    );
  };

  const ActionComponent = ({
    customerWorkspace,
  }: {
    customerWorkspace: CustomerWorkspace;
  }) => {
    const foundWorkSpaceRoleEntry = selectedSupportUser?.workspaceRoles?.find(
      (item) => item?.workspace?.id === customerWorkspace?.id
    );
    return (
      <div style={{ display: 'flex', gap: 40, alignItems: 'center' }}>
        {foundWorkSpaceRoleEntry ? (
          <>
            <img
              src={SVGS.CreateIcon}
              alt="edit"
              style={{ cursor: 'pointer' }}
              onClick={() => onEditHandler(customerWorkspace)}
            />
            <img
              src={SVGS.SmallDeleteIcon}
              alt="delete"
              style={{ cursor: 'pointer' }}
              onClick={() => {
                setShowWarningModal(true);
                setSelectedWorkspace(customerWorkspace);
              }}
            />
          </>
        ) : (
          <div style={{ height: '55px' }}></div>
        )}
      </div>
    );
  };
  const getRowCellDataMap = (accessList: CustomerWorkspace[]) => {
    return accessList.map((accessItem: CustomerWorkspace) => {
      const foundWorkSpaceRoleEntry = selectedSupportUser?.workspaceRoles?.find(
        (item) => item?.workspace?.id === accessItem?.id
      );
      const isChecked = selectedIds.includes(accessItem?.id);
      return {
        // checkBox: (
        //   <div onClick={() => handleSelect(accessItem?.id)}>
        //     <img
        //       src={
        //         isChecked
        //           ? SHARED_SVGS.CheckBoxBlueSVG
        //           : SHARED_SVGS.CheckBoxDefault
        //       }
        //       alt=""
        //       style={{ height: 15, width: 15 }}
        //     />
        //   </div>
        // ),
        access: {
          title: (
            <div className="support-customer-list-avatar-name">
              <Avatar size={32} title={accessItem?.spaceName} cfa={true} />
              <div
                style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}
              >
                <GetString
                  text={accessItem?.spaceName || 'NA'}
                  fontColor="#000"
                />
                {accessItem?.user?.mobile && (
                  <span className="primary-font-regular support-customer-list-avatar-name-text">
                    +{accessItem?.user?.mobile}
                  </span>
                )}
                {accessItem?.user?.email && (
                  <span className="primary-font-regular">
                    {accessItem?.user?.email}
                  </span>
                )}
              </div>
            </div>
          ),
          image: (
            <img
              src={
                isChecked
                  ? SHARED_SVGS.CheckBoxBlueSVG
                  : SHARED_SVGS.CheckBoxDefault
              }
              alt=""
              width={'15px'}
              height={'15px'}
              style={{
                paddingRight: '12px',
                cursor: selectedIds?.includes(accessItem.id)
                  ? 'default'
                  : 'pointer',
              }}
              onClick={() => {
                handleSelect(accessItem?.id);
              }}
            />
          ),
        },

        role: {
          title:
            foundWorkSpaceRoleEntry?.workspaceRole?.title ?? '+ Add Access',
          isHyperLink: !foundWorkSpaceRoleEntry,
          navigate: () => {
            if (!foundWorkSpaceRoleEntry) {
              //  customer is principal or cfa
              if (!accessItem.isBuyer && accessItem.isSeller) {
                setRoleList(initialRoleList);
                setAccessDetails({
                  ...initialAccessDetails,
                  customerName: accessItem.spaceName,
                  actionType: ActionType.ADD_ACCESS,
                });
              } else {
                setRoleList(
                  initialRoleList.filter((role) => role.id !== 'cfa')
                );
                setAccessDetails({
                  ...initialAccessDetails,
                  customerName: accessItem.spaceName,
                  actionType: ActionType.ADD_ACCESS,
                });
              }
              setSelectedWorkspace(accessItem);
              setIsOpenModal(true);
            }
          },
        },
        expiryDate: foundWorkSpaceRoleEntry?.endDate
          ? moment(foundWorkSpaceRoleEntry?.endDate).format('DD/MM/YYYY')
          : '',
        accountStatus: accessItem?.accountStatus ?? '-',
        action: <ActionComponent customerWorkspace={accessItem} />,
      };
    });
  };

  React.useEffect(() => {
    if (
      selectedWorkspace?.id &&
      !selectedWorkspace?.isBuyer &&
      selectedWorkspace.isSeller
    ) {
      fetchCFA({
        workspaceId: selectedWorkspace?.id,
      });
    }
  }, [selectedWorkspace]);

  React.useEffect(() => {
    if (userId) {
      fetchSupportUser({
        supportUserId: userId,
      });
    }
  }, []);

  React.useEffect(() => {
    if (fetchSupportUserResponse?.isSuccess) {
      const supportUser = fetchSupportUserResponse?.data;
      dispatch(updateSelectedSupportUser(supportUser));

      setAccessDetails((prev) => ({
        ...prev,
        customerName: supportUser?.firstName,
      }));
    }
  }, [fetchSupportUserResponse]);

  React.useEffect(() => {
    if (deletedCustomerResponse.isSuccess) {
      const filteredWorkSpaceRoles = selectedSupportUser?.workspaceRoles.filter(
        (item) => item.workspace.id !== selectedWorkspace?.id
      );

      const updatedSupportUser = { ...selectedSupportUser };
      updatedSupportUser.workspaceRoles = filteredWorkSpaceRoles;
      dispatch(updateSelectedSupportUser(updatedSupportUser));

      setToastState({
        isOpen: true,
        title: 'Access Successful Removed',
        description: `We have successfully removed ${selectedWorkspace?.spaceName} access for ${location.state.headerText} user. This user will no longer have access.`,
        type: ToastType.SUCCESS,
      });
    }

    if (deletedCustomerResponse.isError) {
      setToastState({
        isOpen: true,
        title: 'Error',
        description: 'Something went wrong. Please try again after sometime',
        type: ToastType.ERROR,
      });
    }
  }, [deletedCustomerResponse]);

  React.useEffect(() => {
    if (createUserResponse.isSuccess) {
      dispatch(updateSelectedSupportUser(createUserResponse.data));
      const titleMessage =
        accessDetails.actionType === ActionType.ADD_ACCESS
          ? 'Access Successfully Added'
          : 'Access Successfully Updated';
      const descriptionMessage = `We have successfully ${
        accessDetails.actionType === ActionType.ADD_ACCESS ? 'added' : 'updated'
      } ${selectedWorkspace?.spaceName} access for ${
        location.state.headerText
      } user`;
      setToastState({
        isOpen: true,
        title: titleMessage,
        description: descriptionMessage,
        type: ToastType.SUCCESS,
      });
      setSelectedIds([]);
    }
    if (createUserResponse.isError) {
      setToastState({
        isOpen: true,
        title: 'Error',
        description: 'Something went wrong. Please try again after sometime',
        type: ToastType.ERROR,
      });
    }
    // setSelectedIds([]);
  }, [createUserResponse]);

  React.useEffect(() => {
    if (toastState.isOpen) {
      setTimeout(() => {
        setToastState(initialToastState);
      }, 2000);
    }
  }, [toastState]);

  return (
    <>
      <AllInclusiveTable
        columns={columnConfig}
        data={getRowCellDataMap(accessList ?? []) ?? []}
        tableContainerStyles={{
          zIndex: -1,
        }}
      />
      <Modal
        open={isOpenModal}
        onClickClose={() => {
          setIsOpenModal(false);
        }}
        type={ModalType.MUI}
        modalContent={inputFieldForm()}
        customModalStyle={{ paddingVertical: 10 }}
      />
      <WarningModal
        open={showWarningModal}
        onClose={() => setShowWarningModal(false)}
        cancelButton={{
          text: 'Cancel',
          onPress: () => setShowWarningModal(false),
        }}
        primaryButton={{
          text: 'Remove Access',
          onPress: () => {
            deleteCustomer({
              id: selectedSupportUser?.workspaceRoles?.find(
                (item) => item.workspace.id === selectedWorkspace?.id
              )?.id,
            });
            setShowWarningModal(false);
          },
        }}
        content={
          <div>
            Do you want to remove{' '}
            <b>{`${selectedWorkspace?.spaceName ?? ''}`}</b> access for
            {` ${location?.state?.headerText}`}
          </div>
        }
      />
      <Toast
        open={toastState.isOpen}
        setToast={() => setToastState(initialToastState)}
        showButton={false}
        title={toastState.title}
        toastType={toastState.type}
        description={toastState.description}
      />
    </>
  );
};
