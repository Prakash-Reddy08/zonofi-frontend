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
import { KebabMenu, ZoAvatar } from '@zonofi/zo-components';
import { useSupportCustomersHook } from './useSupportCustomersHook';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs/AdapterDayjs';
import { isEmpty } from 'lodash';
import dayjs from 'dayjs';
import { AddPrincipalUserModal } from '../../add-principal-user-modal';
import './support-customer-list.scss';

interface CustomerListProps {
  columns: any;
  onSelectCustomer: (data: WorkspaceRoleEntry) => void;
  fetchSupportUserResponse: any;
  handleFetchSupporUser: () => void;
}
enum ActionType {
  EDIT_ACCESS = 'edit',
  DELETE_ACCESS = 'delete',
  ADD_ACCESS = 'add',
}

export const SupportCustomersList: React.FC<CustomerListProps> = ({
  columns,
  onSelectCustomer,
  fetchSupportUserResponse,
  handleFetchSupporUser,
}) => {
  const mappedWorspaceData = useAppSelector(getMappingDataForSupportUser);

  const { isOpenModal, setIsOpenModal, selectedWorkspace, onEditHandler } =
    useSupportCustomersHook({
      mappedWorspaceData,
    });
  const { theme } = useContext(ThemeContext);
  const statusMap = {
    IMP: 'Implementation',
    LIV: 'Live',
  };

  const getRowCellDataMap = (mappedWorspaceData: WorkspaceRoleEntry[]) => {
    return mappedWorspaceData?.map((workspaceRole, index) => {
      return {
        customerName: (
          <div className="support-customer-container">
            <ZoAvatar title={workspaceRole.workspace.spaceName} />
            <div className="support-customer-container-right">
              <span className="primary-font-regular support-customer-container-right-name">
                {workspaceRole.workspace.spaceName}
              </span>

              <span className="support-customer-container-right-mobile primary-font-regular">
                {workspaceRole?.workspace?.businessDetails?.mobile &&
                  `+91 ${workspaceRole.workspace.businessDetails.mobile
                    .replace(/^0?91/, '')
                    .replace(/^(\d{5})(\d{5})$/, '$1 $2')}`}
              </span>
            </div>
          </div>
        ),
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

  return (
    <>
      <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(fetchSupportUserResponse?.data?.data ?? [])}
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
            handleFetchSupporUser();
          }}
          principalUserId={selectedWorkspace}
        />
      )}
    </>
  );
};
