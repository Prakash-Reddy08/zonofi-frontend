import { AllInclusiveTable, SHARED_SVGS } from '@zonofi/shared';
import {
  AvatarSizeVariants,
  DrawerWrapperNew,
  ZoAvatar,
  ZoButton,
} from '@zonofi/zo-components';
import React from 'react';
import './add-member-to-group-drawer.scss';
import { CustomHeader } from '@zonofi/seller-design-system';
import { useAddMemberToGroupDrawer } from './hooks/use-add-member-to-group-drawer';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { teamMembersConfig } from './hooks/configs/team-member-config';

interface AddMemberToGroupDrawerProps {
  open: boolean;
  onClose: () => void;
  onAddMembers: (members: any[]) => void;
  groupTeamMembers: any[];
  resetDrawerState: boolean;
}

export const AddMemberToGroupDrawer: React.FC<AddMemberToGroupDrawerProps> = ({
  open,
  onClose,
  onAddMembers,
  groupTeamMembers,
  resetDrawerState,
}) => {
  const groupName = 'New Group';
  const {
    clearAllInPage,
    clearSelection,
    currentSelected,
    data,
    getSelectedObjects,
    lastPage,
    pageNo,
    pageSize,
    recordRange,
    setPageNo,
    setPageSize,
    setSelected,
    toggleSelect,
    totalSelected,
  } = useAddMemberToGroupDrawer({ groupTeamMembers, resetDrawerState });

  const selectAllInPage = () => {
    const idsInPage = data.map((item) => item.id); // you MUST have item.id
    setSelected((prev) => ({
      ...prev,
      [pageNo]: idsInPage,
    }));
  };

  const checkboxData = {
    checkboxIcon: (() => {
      if (currentSelected?.length === data?.length) {
        return SHARED_SVGS.CheckBoxZonoBlue;
      } else if (currentSelected?.length === 0) {
        return SHARED_SVGS.UncheckedBox;
      }
      return SHARED_SVGS.Neutral;
    })(),
    handleCheckboxClick: () => {
      currentSelected?.length === data?.length
        ? clearAllInPage()
        : selectAllInPage();
    },
  };

  const columns = useReactTableCell(
    teamMembersConfig,
    () => {},
    '',
    () => {},
    '',
    () => {},
    checkboxData
  );

  const getColumnData = () => {
    return data?.map((item) => {
      const isSelected = currentSelected?.includes(item?.id);
      return {
        teamMember: {
          title: (
            <div className="team-member-container">
              <ZoAvatar
                title={
                  typeof item?.name === 'string' ? item?.name : 'Default Title'
                }
                shape="round"
                variant={AvatarSizeVariants.LARGE}
              />
              <div className="team-member-container-right">
                <span className="team-member-container-right-name primary-font-regular">
                  {item?.name}
                </span>
                <div className="team-member-container-right-below">
                  <span className="team-member-container-right-below-mobile primary-font-regular">
                    {`+${item?.mobile}`}
                  </span>
                </div>
              </div>
            </div>
          ),
          image: (
            <img
              src={
                isSelected
                  ? SHARED_SVGS.CheckBoxZonoBlue
                  : SHARED_SVGS.UncheckedBox
              }
              alt=""
              width={16}
              height={16}
              onClick={() => {
                toggleSelect(item?.id);
              }}
              className="team-member-checkbox"
            />
          ),
        },
        role: (
          <span className="team-member-role primary-font-regular">
            {item?.teamMemberRole?.[0]?.title}
          </span>
        ),
        type: item?.userType ?? '-',
      };
    });
  };

  return (
    <DrawerWrapperNew
      width="45%"
      open={open}
      onClose={onClose}
      variant="default"
    >
      <div className="add-member-to-group-drawer">
        <div className="add-member-to-group-drawer-header">
          <span className="add-member-to-group-drawer-header-text primary-font-semibold">
            Add Team Member to "{groupName}"
          </span>
          <img
            src={SHARED_SVGS.CloseIconNew}
            alt=""
            className="add-member-to-group-drawer-header-icon"
            onClick={onClose}
          />
        </div>
        <div className="add-member-to-group-drawer-body">
          <div className="table-custom-header">
            <CustomHeader
              left={['heading']}
              right={['search', 'break', 'pagination']}
              heading={{ text: 'Team Members', fontSize: 14 }}
              pagination={{
                startRecord: recordRange.startRecord,
                endRecord: recordRange.endRecord,
                lastPage:
                  lastPage || Math.ceil(recordRange.totalRecords / pageSize),
                pageNo: pageNo,
                setPageNo: setPageNo,
                totalRecords: recordRange.totalRecords,
                pageSize: pageSize,
                setPageSize: setPageSize,
              }}
            />
          </div>
          <div className="members-table">
            <AllInclusiveTable
              columns={columns}
              data={getColumnData()}
              wrapperClassName={'fixActionColumn custom-table'}
              overrideCellWidth={true}
              customStyles={{
                borderTop: '1px solid #EEEFF2',
                borderBottom: '1px solid #EEEFF2',
              }}
            />
          </div>
        </div>
        <div className="add-member-to-group-drawer-footer">
          <div className="add-member-to-group-drawer-footer-left">
            <span className="member-count-text primary-font-regular">
              {totalSelected} Selected
            </span>
            <span
              className="clear-selection-text-btn primary-font-regular"
              onClick={clearSelection}
            >
              Clear Selection
            </span>
          </div>
          <div className="add-member-to-group-drawer-footer-right">
            <ZoButton onClick={onClose} label="Cancel" className="cancel-btn" />
            <ZoButton
              onClick={() => {
                const selectedMembers = getSelectedObjects().map((member) => ({
                  id: member.id,
                  name: member.name,
                  mobile: member.mobile,
                  title: member.teamMemberRole?.[0]?.title || '',
                  userType: member.userType,
                }));

                onAddMembers(selectedMembers);
                onClose();
              }}
              label="Add"
              className="add-btn"
            />
          </div>
        </div>
      </div>
    </DrawerWrapperNew>
  );
};
