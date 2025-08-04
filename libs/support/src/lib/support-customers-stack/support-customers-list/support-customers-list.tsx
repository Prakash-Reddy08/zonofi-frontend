import {
  AllInclusiveTable,
  Button,
  colors,
  Modal,
  ModalType,
  SelectDropDown,
  SHARED_SVGS,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import Icon from 'react-native-easy-icon';
import {
  getMappingDataForSupportUser,
  MappedWorskpaceForSupportResponse,
  useAppSelector,
  WorkspaceRoleEntry,
} from '@zonofi/seller-rtk-store';
import { KebabMenu } from '@zonofi/zo-components';
import { useSupportCustomersHook } from './useSupportCustomersHook';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs/AdapterDayjs';
import { isEmpty } from 'lodash';
import dayjs from 'dayjs';
import { AddPrincipalUserModal } from '../../add-principal-user-modal';

interface CustomerListProps {
  columns: any;
  onSelectCustomer: (data: WorkspaceRoleEntry) => void;
}
enum ActionType {
  EDIT_ACCESS = 'edit',
  DELETE_ACCESS = 'delete',
  ADD_ACCESS = 'add',
}

export const SupportCustomersList: React.FC<CustomerListProps> = ({
  columns,
  onSelectCustomer,
}) => {
  const mappedWorspaceData = useAppSelector(getMappingDataForSupportUser);

  const {
    inputList,
    isOpenModal,
    setIsOpenModal,
    accessDetails,
    setAccessDetails,
    isUserActionDisable,
    selectedWorkspace,
    onUpdateUser,
    onEditHandler,
  } = useSupportCustomersHook({
    mappedWorspaceData,
  });
  const { theme } = useContext(ThemeContext);
  const statusMap = {
    IMP: 'Implementation',
    LIV: 'Live',
  };

  const getRowCellDataMap = (
    mappedWorspaceData: MappedWorskpaceForSupportResponse
  ) => {
    return mappedWorspaceData.workspaceRoles.map((workspaceRole, index) => {
      return {
        customerName: {
          companyName: workspaceRole.workspace.spaceName,
          profilePic: null,
        },
        customerCode: workspaceRole.workspace.code,
        role: workspaceRole.workspaceRole.title,
        accountStatus: workspaceRole?.workspace?.businessDetails?.accountStatus
          ? statusMap[
              workspaceRole?.workspace?.businessDetails?.accountStatus
            ] || 'Hold'
          : '',
        select: {
          title: 'Select',
          image: (
            <Icon
              type="font-awesome5"
              name="arrow-circle-right"
              size={14}
              style={[{ color: colors.steelBlue.color, marginLeft: 6 }]}
            />
          ),
          isHyperLink: true,
          navigate: () => {
            onSelectCustomer(workspaceRole);
          },
        },
        action: (
          <KebabMenu
            options={[
              {
                icon: SHARED_SVGS.EditIcon,
                text: 'Edit',
                onClick: () => {
                  onEditHandler(workspaceRole);
                },
                fontColor: 'black',
              },
            ]}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'right',
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
          />
        ),
      };
    });
  };

  const inputFieldForm = () => {
    console.log(accessDetails, 'return the accessDetails');
    const foundWorkSpaceRoleEntry = mappedWorspaceData?.workspaceRoles?.find(
      (item) => item.workspace.id === selectedWorkspace?.id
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
                isEmpty(accessDetails.expiryDate)
                  ? null
                  : dayjs(accessDetails?.expiryDate)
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

  return (
    <>
      <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(mappedWorspaceData)}
      />
      {isOpenModal && (
        <AddPrincipalUserModal
          isOpen={
            isOpenModal
              ? {
                  isOpen: true,
                  text: 'Edit',
                }
              : {
                  isOpen: false,
                  text: 'New',
                }
          }
          onClose={() => {
            setIsOpenModal(false);
          }}
          principalUserId={selectedWorkspace?.id}
        />
      )}
      {/* <Modal
        open={isOpenModal}
        onClickClose={() => {
          setIsOpenModal(false);
        }}
        type={ModalType.MUI}
        modalContent={inputFieldForm()}
        customModalStyle={{ paddingVertical: 10 }}
      /> */}
    </>
  );
};
